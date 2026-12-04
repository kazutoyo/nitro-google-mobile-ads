import { test as mobileTest } from '@e2e-dev/mobile'

export const test = mobileTest.extend<{}, { installExample: void }>({
  installExample: [async ({ device }, use) => {
    await device.installApp()
    await use()
  }, { scope: 'worker', auto: true }],
})
