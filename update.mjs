/**
 * Upstream check: this plugin ships as a checkout, so "is there a newer
 * release" is a question about the GitHub repo, not about npm. The answer is
 * cached for six hours in the same state file the switches use.
 *
 * Versions are compared as full semantic versions, prerelease part included:
 * 0.1.1-alpha.1 < 0.1.1-alpha.2 < 0.1.1. Comparing the first three numbers
 * only would treat a prerelease as equal to the release it precedes and would
 * never see a hyphen tag at all.
 */
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
export const REPO = 'hzlm124/humanities-workbench'
export const RELEASES_URL = `https://api.github.com/repos/${REPO}/releases?per_page=100`
export const RELEASES_PAGE = `https://github.com/${REPO}/releases`
export const CACHE_MS = 6 * 60 * 60 * 1000

/** Version of the checkout that is actually loaded. */
export function localVersion() {
  try {
    return JSON.parse(readFileSync(join(HERE, 'package.json'), 'utf8')).version || '0.0.0'
  } catch {
    return '0.0.0'
  }
}

/**
 * Split a tag into the three numbers plus the prerelease identifiers.
 * Build metadata after + is ignored, as the spec says it must be.
 * Anything that is not major.minor.patch returns null.
 */
export function parseVersion(value) {
  const text = String(value || "").trim().replace(/^v/i, "")
  const m = text.match(/^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/)
  if (!m) return null
  return {
    major: Number(m[1]),
    minor: Number(m[2]),
    patch: Number(m[3]),
    pre: m[4] ? m[4].split('.') : [],
  }
}

/**
 * Prerelease precedence per the spec: numeric identifiers compare as numbers
 * and rank below alphanumeric ones, a longer set of identifiers wins when all
 * the shared ones are equal, and no prerelease at all outranks any prerelease.
 */
function comparePrerelease(a, b) {
  if (!a.length && !b.length) return 0
  if (!a.length) return 1
  if (!b.length) return -1
  const width = Math.max(a.length, b.length)
  for (let i = 0; i < width; i += 1) {
    const left = a[i]
    const right = b[i]
    if (left === undefined) return -1
    if (right === undefined) return 1
    const leftNum = /^\d+$/.test(left)
    const rightNum = /^\d+$/.test(right)
    if (leftNum && rightNum) {
      const x = Number(left)
      const y = Number(right)
      if (x !== y) return x < y ? -1 : 1
    } else if (leftNum !== rightNum) {
      return leftNum ? -1 : 1
    } else if (left !== right) {
      return left < right ? -1 : 1
    }
  }
  return 0
}

/** Full comparison; an unparsable tag counts as equal, never as newer. */
export function compareVersion(a, b) {
  const x = parseVersion(a)
  const y = parseVersion(b)
  if (!x || !y) return 0
  for (const key of ['major', 'minor', 'patch']) {
    if (x[key] !== y[key]) return x[key] < y[key] ? -1 : 1
  }
  return comparePrerelease(x.pre, y.pre)
}

/** Release notes reduced to one readable line. */
export function cleanNotes(body, max = 300) {
  const text = String(body || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#*_>`|-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
  return text.length > max ? text.slice(0, max - 1) + '…' : text
}

/**
 * Ask GitHub for the release list and keep the highest version on it.
 * /releases/latest hides prereleases, so a checkout on alpha would never see
 * the next alpha; the list carries both kinds and this picks by full version.
 */
export async function fetchLatest(options = {}) {
  const fetchImpl = options.fetchImpl || globalThis.fetch
  if (typeof fetchImpl !== 'function') throw new Error('没有可用的 fetch')
  const timeoutMs = Number(options.timeoutMs) || 8000
  const token = options.token || process.env.HW_GITHUB_TOKEN || process.env.GITHUB_TOKEN || ''
  const headers = { accept: 'application/vnd.github+json', 'user-agent': 'humanities-workbench' }
  if (token) headers.authorization = `Bearer ${token}`
  const ac = new AbortController()
  const timer = setTimeout(() => ac.abort(), timeoutMs)
  try {
    const res = await fetchImpl(RELEASES_URL, { headers, signal: ac.signal })
    if (!res || !res.ok) throw new Error(`GitHub ${res ? res.status : '无响应'}`)
    const body = await res.json()
    const rows = Array.isArray(body) ? body : []
    let pick = null
    for (const row of rows) {
      if (!row || row.draft) continue
      const tag = String(row.tag_name || '')
      if (!parseVersion(tag)) continue
      if (!pick || compareVersion(tag, String(pick.tag_name || '')) > 0) pick = row
    }
    if (!pick) throw new Error('上游没有可用的 Release')
    return {
      latest: String(pick.tag_name || '').replace(/^v/i, ''),
      url: pick.html_url || RELEASES_PAGE,
      notes: cleanNotes(pick.body),
      publishedAt: pick.published_at || '',
      prerelease: Boolean(pick.prerelease),
    }
  } finally {
    clearTimeout(timer)
  }
}

function report(version, record, cached, error) {
  const latest = record && record.latest ? String(record.latest) : ''
  const out = {
    version,
    latest,
    behind: Boolean(latest) && compareVersion(version, latest) < 0,
    prerelease: Boolean(record && record.prerelease),
    url: (record && record.url) || RELEASES_PAGE,
    notes: (record && record.notes) || '',
    publishedAt: (record && record.publishedAt) || '',
    checkedAt: (record && record.checkedAt) || '',
    cached: Boolean(cached),
  }
  if (error) out.error = error
  return out
}

function shortError(error) {
  const message = String((error && error.message) || error || '请求失败')
  if (/abort/i.test(message)) return '连接超时'
  return message.slice(0, 80)
}

/**
 * Ask GitHub whether a newer release exists. A cached answer younger than
 * CACHE_MS wins unless force is set; a failed request falls back to the cache.
 */
export async function checkUpdate(options = {}) {
  const version = localVersion()
  const now = Number(options.now) || Date.now()
  const cached = options.state && options.state.update && typeof options.state.update === 'object' ? options.state.update : null
  const stamp = cached && Date.parse(cached.checkedAt || '')
  const fresh = Boolean(cached && cached.latest && Number.isFinite(stamp) && now - stamp < CACHE_MS)
  if (fresh && !options.force) return { ...report(version, cached, true), record: null }
  try {
    const remote = await fetchLatest(options)
    const record = { ...remote, checkedAt: new Date(now).toISOString() }
    return { ...report(version, record, false), record }
  } catch (error) {
    const message = shortError(error)
    if (cached && cached.latest) return { ...report(version, cached, true, message), record: null }
    return { ...report(version, null, false, message), record: null }
  }
}
