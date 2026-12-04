import type { E2EConfig } from 'e2e'
import { mobile } from '@e2e-dev/mobile'
import { chatgpt } from 'e2e/oauth/chatgpt'

const platform = process.env.E2E_PLATFORM ?? 'ios'
if (platform !== 'ios' && platform !== 'android') {
  throw new Error('E2E_PLATFORM must be ios or android.')
}

const device = process.env.E2E_DEVICE
if (!device) {
  throw new Error('Set E2E_DEVICE to the device address from your simlock lease.')
}

const ios = platform === 'ios'
const port = process.env.E2E_PORT ?? '8090'
const hostUrl = `http://127.0.0.1:${port}`
const deviceUrl = ios ? hostUrl : `http://10.0.2.2:${port}`

export default {
  targets: [{
    name: platform,
    engine: mobile({ platform, device }),
    app: {
      bundleId: ios ? 'com.example.adsexample' : 'dev.nitroads.sample',
      appPath: process.env.E2E_APP_PATH ?? (ios
        ? './example/.nitro/build/Build/Products/Debug-iphonesimulator/NitroUI.app'
        : './example/android/app/build/outputs/apk/debug/app-debug.apk'),
      launchArguments: {
        NitroUIDevServerURL: deviceUrl,
        NitroUITestRun: ios ? 'YES' : true,
      },
      readyUrl: `${hostUrl}/app.js?platform=${platform}`,
      command: {
        executable: 'bun',
        args: ['run', 'start'],
        cwd: 'example',
        env: { NITRO_DEV_SERVER_URL: hostUrl },
        log: '.e2e/logs/example.log',
      },
    },
  }],
  agents: { default: { model: chatgpt(process.env.E2E_MODEL ?? 'gpt-6-luna') } },
  workers: 1,
  assertionTimeout: 30_000,
} satisfies E2EConfig
