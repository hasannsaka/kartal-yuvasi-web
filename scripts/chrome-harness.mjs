import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { createServer } from 'node:http'
import { mkdtemp, readFile, rm, stat } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { extname, join, resolve, sep } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

const mediaTypes = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.gif': 'image/gif', '.woff2': 'font/woff2'
}

export async function serveDist() {
  const root = resolve('dist')
  await stat(resolve(root, 'index.html'))
  const server = createServer(async (request, response) => {
    try {
      const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
      const path = resolve(root, '.' + pathname)
      if (path !== root && !path.startsWith(root + sep)) throw new Error('Geçersiz yol')
      const file = extname(path) ? path : resolve(root, 'index.html')
      const contents = await readFile(file)
      response.writeHead(200, { 'Content-Type': mediaTypes[extname(file)] ?? 'application/octet-stream' })
      response.end(contents)
    } catch {
      response.writeHead(404)
      response.end()
    }
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  return { url: 'http://127.0.0.1:' + server.address().port, close: () => server.close() }
}

export async function openChrome() {
  const chrome = process.env.CHROME_PATH || (process.platform === 'win32'
    ? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
    : 'google-chrome')
  const profile = await mkdtemp(join(tmpdir(), 'kartal-chrome-'))
  const processHandle = spawn(chrome, [
    '--headless', '--disable-gpu', '--no-first-run', '--remote-debugging-pipe', '--user-data-dir=' + profile
  ], { stdio: ['ignore', 'ignore', 'pipe', 'pipe', 'pipe'] })
  const pending = new Map()
  const listeners = []
  let messageId = 0
  let buffer = ''
  let stderr = ''
  processHandle.stderr.setEncoding('utf8')
  processHandle.stderr.on('data', chunk => { stderr = (stderr + chunk).slice(-3000) })
  processHandle.once('close', () => {
    void rm(profile, { recursive: true, force: true, maxRetries: 3 }).catch(() => {})
  })

  function rejectPending(error) {
    for (const request of pending.values()) request.reject(error)
    pending.clear()
  }

  processHandle.on('error', rejectPending)
  processHandle.on('exit', code => rejectPending(new Error('Chrome kapandı: ' + code + '\n' + stderr.trim())))
  processHandle.stdio[3].on('error', rejectPending)
  processHandle.stdio[4].setEncoding('utf8')
  processHandle.stdio[4].on('data', chunk => {
    buffer += chunk
    let separator
    while ((separator = buffer.indexOf('\0')) !== -1) {
      const message = JSON.parse(buffer.slice(0, separator))
      buffer = buffer.slice(separator + 1)
      const request = pending.get(message.id)
      if (request) {
        pending.delete(message.id)
        if (message.error) request.reject(new Error(message.error.message))
        else request.resolve(message.result)
      } else if (message.method) {
        for (const listener of listeners) listener(message)
      }
    }
  })

  function send(method, params = {}, sessionId) {
    return new Promise((resolve, reject) => {
      const id = ++messageId
      const timer = setTimeout(() => {
        pending.delete(id)
        reject(new Error('Chrome yanıt vermedi: ' + method))
      }, 18000)
      pending.set(id, {
        resolve(value) { clearTimeout(timer); resolve(value) },
        reject(error) { clearTimeout(timer); reject(error) }
      })
      processHandle.stdio[3].write(JSON.stringify({ id, method, params, sessionId }) + '\0')
    })
  }

  try {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
    const call = (method, params) => send(method, params, sessionId)
    await Promise.all(['Page', 'Runtime', 'Network', 'Log'].map(domain => call(domain + '.enable')))
    return { call, on: listener => listeners.push(listener), close: () => processHandle.kill() }
  } catch (error) {
    processHandle.kill()
    throw error
  }
}

export async function evaluate(browser, expression) {
  const result = await browser.call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text)
  return result.result.value
}

export async function until(browser, condition, timeout = 10000) {
  const started = Date.now()
  do {
    const value = await evaluate(browser, condition)
    if (value) return value
    await delay(50)
  } while (Date.now() - started < timeout)
  throw new Error('Beklenen tarayıcı durumu oluşmadı: ' + condition)
}
