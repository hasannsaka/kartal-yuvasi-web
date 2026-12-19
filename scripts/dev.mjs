import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

if (existsSync('.env')) process.loadEnvFile()

const apiBase = 'http://127.0.0.1:3001/api'
const managed = !process.env.NUXT_CATALOG_UPSTREAM && !process.env.NUXT_PUBLIC_CATALOG_API

function start(script, args = [], env = process.env, flags = []) {
  return spawn(process.execPath, [...flags, resolve(script), ...args], { env, stdio: 'inherit', windowsHide: true })
}

async function healthy() {
  try {
    const response = await fetch(apiBase + '/health', { signal: AbortSignal.timeout(700) })
    return response.ok && (await response.json()).data?.service === 'kartal-catalog'
  } catch { return false }
}

let api
let nuxt
function stop() {
  api?.kill()
  nuxt?.kill()
}

try {
  if (managed && !await healthy()) {
    api = start('server-api/index.ts', [], { ...process.env, API_HOST: '127.0.0.1', API_PORT: '3001' }, ['--import', 'tsx'])
    const deadline = Date.now() + 30_000
    let ready = await healthy()
    while (!ready && api.exitCode === null && Date.now() < deadline) {
      await delay(200)
      ready = await healthy()
    }
    if (!ready) throw new Error('Kartal katalog API’si 3001 portunda başlatılamadı. API çıktısını kontrol edin.')
  }

  nuxt = start('node_modules/@nuxt/cli/bin/nuxi.mjs', ['dev', '--host', '127.0.0.1', ...process.argv.slice(2)])
  for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, stop)
  nuxt.on('exit', code => { api?.kill(); process.exitCode = code ?? 0 })
  nuxt.on('error', error => { console.error(error.message); stop(); process.exitCode = 1 })
} catch (error) {
  console.error(error.message)
  stop()
  process.exitCode = 1
}
