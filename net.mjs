/**
 * Outbound HTTP with an optional proxy.
 *
 * Resolution order: proxy.txt (written by the panel) → HTTPS_PROXY / HTTP_PROXY / ALL_PROXY →
 * the OS proxy setting → a local proxy port that answers on 127.0.0.1. Nothing found means a
 * direct connection, exactly as before.
 *
 * The dispatcher comes from a bundled undici; when it cannot be loaded the request still goes
 * out and proxyReport() says so instead of pretending.
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { homedir } from 'node:os'
import { pathToFileURL } from 'node:url'
import { spawnSync } from 'node:child_process'
import net from 'node:net'

const DATA = join(homedir(), '.dsh', 'humanities-workbench')
export const PROXY_FILE = join(DATA, 'proxy.txt')

const PROBE_PORTS = [7890, 7897, 10809, 10808, 8080, 1080, 20171]
const ENV_KEYS = ['HTTPS_PROXY', 'https_proxy', 'HTTP_PROXY', 'http_proxy', 'ALL_PROXY', 'all_proxy']
const UNDICI = [
  join(homedir(), '.dsh', 'profiles', 'desktop', 'node_modules', 'undici', 'index.js'),
  join(homedir(), '.dsh', 'profiles', 'web', 'node_modules', 'undici', 'index.js'),
  join(homedir(), '.dsh', 'dsh-runtimes', 'dsh-primary-runtime', 'dependencies', 'pnpm', 'dist', 'node_modules', 'undici', 'index.js'),
]

function fromFile() {
  try {
    const line = readFileSync(PROXY_FILE, 'utf8')
      .split(/\r?\n/)
      .map((s) => s.trim())
      .find((s) => s && !s.startsWith('#'))
    if (line) return line
  } catch { /* no file is the normal case */ }
  return ''
}

function fromEnv() {
  for (const key of ENV_KEYS) {
    const value = String(process.env[key] || '').trim()
    if (value) return value
  }
  return ''
}

function run(cmd, args) {
  try {
    const r = spawnSync(cmd, args, { encoding: 'utf8', timeout: 2500, windowsHide: true })
    return r.status === 0 ? String(r.stdout || '') : ''
  } catch { return '' }
}

/** "host:port", "https=host:port;http=..." and full URLs all become an http(s) URL. */
function normalize(value) {
  const raw = String(value || '').trim()
  if (!raw) return ''
  const parts = raw.split(';').map((s) => s.trim()).filter(Boolean)
  const picked = parts.find((s) => /^https=/i.test(s)) || parts.find((s) => !s.includes('=')) || parts[0]
  const bare = picked.replace(/^https?=/i, '')
  return /^https?:\/\//i.test(bare) ? bare : 'http://' + bare
}

function fromSystem() {
  if (process.platform === 'win32') {
    const key = 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings'
    if (!/ProxyEnable\s+REG_DWORD\s+0x1/i.test(run('reg', ['query', key, '/v', 'ProxyEnable']))) return ''
    const hit = /ProxyServer\s+REG_SZ\s+(\S+)/i.exec(run('reg', ['query', key, '/v', 'ProxyServer']))
    return hit ? normalize(hit[1]) : ''
  }
  if (process.platform === 'darwin') {
    const out = run('scutil', ['--proxy'])
    if (!/HTTPEnable\s*:\s*1/.test(out)) return ''
    const host = /HTTPProxy\s*:\s*(\S+)/.exec(out)
    const port = /HTTPPort\s*:\s*(\d+)/.exec(out)
    return host && port ? 'http://' + host[1] + ':' + port[1] : ''
  }
  const mode = run('gsettings', ['get', 'org.gnome.system.proxy', 'mode']).trim().replace(/'/g, '')
  if (mode !== 'manual') return ''
  const host = run('gsettings', ['get', 'org.gnome.system.proxy.http', 'host']).trim().replace(/'/g, '')
  const port = run('gsettings', ['get', 'org.gnome.system.proxy.http', 'port']).trim()
  return host && port ? 'http://' + host + ':' + port : ''
}

function connectOnce(port, timeoutMs) {
  return new Promise((resolve) => {
    const socket = net.connect({ host: '127.0.0.1', port })
    let done = false
    const finish = (value) => { if (!done) { done = true; socket.destroy(); resolve(value) } }
    socket.setTimeout(timeoutMs, () => finish(false))
    socket.once('connect', () => finish(true))
    socket.once('error', () => finish(false))
  })
}

async function fromProbe() {
  const results = await Promise.all(PROBE_PORTS.map((p) => connectOnce(p, 220)))
  const index = results.findIndex(Boolean)
  return index >= 0 ? 'http://127.0.0.1:' + PROBE_PORTS[index] : ''
}

let resolved = { at: 0, value: null }
const TTL = 30000

function remember(value) {
  resolved = { at: Date.now(), value }
  return value
}

/** { url, source } — source is file | env | system | probe | none. */
export async function resolveProxy(force = false) {
  if (!force && resolved.value && Date.now() - resolved.at < TTL) return resolved.value
  const explicit = fromFile()
  if (explicit) return remember({ url: explicit, source: 'file' })
  const env = fromEnv()
  if (env) return remember({ url: env, source: 'env' })
  const system = fromSystem()
  if (system) return remember({ url: system, source: 'system' })
  const probed = await fromProbe()
  if (probed) return remember({ url: probed, source: 'probe' })
  return remember({ url: '', source: 'none' })
}

/** Write (or clear) the explicit proxy the panel manages. */
export function setProxy(value) {
  const next = String(value || '').trim()
  resolved = { at: 0, value: null }
  try {
    mkdirSync(DATA, { recursive: true })
    if (!next) { rmSync(PROXY_FILE, { force: true }); return { ok: true, cleared: true } }
    writeFileSync(PROXY_FILE, next + '\n', 'utf8')
    return { ok: true, cleared: false }
  } catch (error) {
    return { ok: false, error: String((error && error.message) || error) }
  }
}

let agentCache = { url: '', agent: null }

async function agentFor(url) {
  if (agentCache.url === url) return agentCache.agent
  agentCache = { url, agent: null }
  for (const file of UNDICI) {
    if (!existsSync(file)) continue
    try {
      const mod = await import(pathToFileURL(file).href)
      if (typeof mod.ProxyAgent === 'function') { agentCache.agent = new mod.ProxyAgent(url); return agentCache.agent }
    } catch { /* next candidate */ }
  }
  return null
}

/** fetch() that honours the resolved proxy; falls back to a direct request. */
export async function proxyFetch(url, init = {}) {
  const { url: proxy } = await resolveProxy()
  if (!proxy || !/^https?:\/\//i.test(proxy)) return fetch(url, init)
  const agent = await agentFor(proxy)
  if (!agent) return fetch(url, init)
  try {
    return await fetch(url, { ...init, dispatcher: agent })
  } catch (error) {
    throw new Error('代理不可用（' + proxy + '）：' + (error && error.message ? error.message : error))
  }
}

/** What the panel and hw_browser_state report about outbound traffic. */
export async function proxyReport() {
  const { url, source } = await resolveProxy()
  const socks = /^socks/i.test(url)
  const usable = Boolean(url) && !socks
  return {
    proxy: url,
    source,
    mode: !url ? 'direct' : (socks ? 'socks-unsupported' : 'http-proxy'),
    dispatcher: !usable ? 'builtin' : (UNDICI.some((p) => existsSync(p)) ? 'undici' : 'unavailable'),
    file: PROXY_FILE,
    note: socks ? 'SOCKS 代理 Node 侧不支持，请填 HTTP 端口' : '',
  }
}
