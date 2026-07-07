import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const FIXTURE = new URL('../test/fixture', import.meta.url)
const fixtureDir = fileURLToPath(FIXTURE)
const pm = existsSync(`${fixtureDir}/pnpm-lock.yaml`) ? 'pnpm' : 'npm'

function run(command, args) {
  const result = spawnSync(command, args, {
    cwd: fixtureDir,
    stdio: 'inherit',
  })

  if (result.status !== 0) {
    process.exit(result.status ?? 1)
  }
}

run(pm, ['install'])
run(pm, ['run', 'build'])

const distDir = fileURLToPath(new URL('../test/fixture/dist', import.meta.url))
const htmlFiles = readdirSync(distDir).filter((name) => name.endsWith('.html'))
const indexHtml = readFileSync(`${distDir}/index.html`, 'utf8')

const hasClientRouterScript =
  indexHtml.includes('ClientRouter') ||
  indexHtml.includes('astro&type=script') ||
  indexHtml.includes('astro-view-transitions-enabled')

if (!hasClientRouterScript) {
  console.error('FAIL: ClientRouter script missing from built index.html')
  console.error(indexHtml.slice(0, 1200))
  process.exit(1)
}

console.log(`PASS: ClientRouter script present (${htmlFiles.length} html file(s) built)`)
