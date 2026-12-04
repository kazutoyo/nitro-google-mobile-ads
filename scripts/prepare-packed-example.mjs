import { execFileSync } from 'node:child_process'
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const repo = fileURLToPath(new URL('../', import.meta.url))
const [directory] = process.argv.slice(2)
if (!directory) throw new Error('Pass a new directory for the packed Example.')

const destination = resolve(directory)
const tarballs = join(destination, 'tarballs')
mkdirSync(destination)
mkdirSync(tarballs)
const example = join(destination, 'example')
const trackedFiles = execFileSync('git', ['ls-files', '-z', '--', 'example'], { cwd: repo, encoding: 'utf8' })
for (const path of trackedFiles.split('\0').filter(Boolean)) {
  const target = join(destination, path)
  mkdirSync(dirname(target), { recursive: true })
  cpSync(join(repo, path), target)
}

const manifestPath = join(example, 'package.json')
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
const names = Object.keys(manifest.dependencies).filter(name => name === 'nitro-google-mobile-ads' || name.startsWith('nitro-google-mobile-ads-'))
const workspaces = names.flatMap(name => ['--workspace', name])
execFileSync('npm', ['pack', ...workspaces, '--pack-destination', tarballs], { cwd: repo, stdio: 'inherit' })

for (const name of names) {
  const { version } = JSON.parse(readFileSync(join(repo, 'packages', name, 'package.json'), 'utf8'))
  const filename = `${name}-${version}.tgz`
  const files = execFileSync('tar', ['-tzf', join(tarballs, filename)], { encoding: 'utf8' }).split('\n')
  for (const required of ['LICENSE', 'nitro.json', 'Package.swift', 'android/build.gradle', 'src/index.ts']) {
    if (!files.includes(`package/${required}`)) throw new Error(`${name} is missing ${required}`)
  }
  for (const [platform, suffix] of [['apple/swift', '.swift'], ['android/kotlin', '.kt'], ['shared/javascript', '.cjs']]) {
    const prefix = `package/nitrogen/generated/${platform}/`
    if (!files.some(file => file.startsWith(prefix) && file.endsWith(suffix))) {
      throw new Error(`${name} is missing the ${platform} bindings`)
    }
  }
  manifest.dependencies[name] = `file:../tarballs/${filename}`
}
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
