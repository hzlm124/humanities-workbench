/**
 * Upstream check without the network: full semantic version comparison
 * (prerelease included), picking the highest release from a list, release-note
 * cleaning, cache reuse, a stale cache, and a failing request.
 */
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const dir = mkdtempSync(join(tmpdir(), 'hw-update-'))
process.env.HW_STATE_FILE = join(dir, 'state.json')
writeFileSync(process.env.HW_STATE_FILE, JSON.stringify({ method: true, corpus: true, config: '', updatedAt: '' }) + '\n')

const upd = await import('../update.mjs')
const { readState, writeState } = await import('../state.mjs')

let pass = 0
const fails = []
const check = (name, ok, detail) => { if (ok) { pass += 1; return } fails.push(name + (detail === undefined ? '' : ' [' + detail + ']')) }

check('local version reads package', /^\d+\.\d+\.\d+/.test(upd.localVersion()), upd.localVersion())
check('parse keeps prerelease', JSON.stringify(upd.parseVersion('v0.1.1-alpha.1')) === '{"major":0,"minor":1,"patch":1,"pre":["alpha","1"]}', JSON.stringify(upd.parseVersion('v0.1.1-alpha.1')))
check('parse rejects junk', upd.parseVersion('nightly') === null)
check('parse ignores build metadata', JSON.stringify(upd.parseVersion('0.1.1+build.7')) === '{"major":0,"minor":1,"patch":1,"pre":[]}', JSON.stringify(upd.parseVersion('0.1.1+build.7')))

check('compare lower', upd.compareVersion('0.0.8', '0.0.9') === -1)
check('compare equal', upd.compareVersion('v0.0.9', '0.0.9') === 0)
check('compare higher', upd.compareVersion('0.1.0', '0.0.9') === 1)
check('compare junk equals', upd.compareVersion('nope', '1.0.0') === 0)
check('prerelease sits below its release', upd.compareVersion('0.1.1-alpha.2', '0.1.1') === -1)
check('release sits above its prerelease', upd.compareVersion('0.1.1', '0.1.1-alpha.2') === 1)
check('prerelease ladder advances', upd.compareVersion('0.1.1-alpha.1', '0.1.1-alpha.2') === -1)
check('prerelease numbers compare as numbers', upd.compareVersion('0.1.1-alpha.9', '0.1.1-alpha.10') === -1)
check('newer prerelease beats older release', upd.compareVersion('0.1.0', '0.1.1-alpha.1') === -1)
check('rc ranks above alpha', upd.compareVersion('0.1.0-rc.2', '0.1.0-alpha.9') === 1)
check('numeric identifier ranks below word', upd.compareVersion('0.1.1-1', '0.1.1-alpha') === -1)
check('build metadata ignored in compare', upd.compareVersion('0.1.1-alpha.1+build.7', '0.1.1-alpha.1') === 0)

check('notes flattened', upd.cleanNotes('## 标题\n\n- 一条\n- 两条') === '标题 一条 两条', JSON.stringify(upd.cleanNotes('## 标题\n\n- 一条\n- 两条')))
const longNotes = upd.cleanNotes('x'.repeat(500))
check('notes capped', longNotes.length === 300 && longNotes.endsWith('…'), longNotes.length)

// A version above whatever this checkout ships, so the check stays honest after a bump.
const local = upd.parseVersion(upd.localVersion())
const nextVersion = local ? local.major + '.' + local.minor + '.' + (local.patch + 1) : '9.9.9'
const okFetch = async () => ({ ok: true, status: 200, json: async () => ([
  { tag_name: 'v' + nextVersion, html_url: 'https://example.test/r', body: '修复若干', published_at: '2026-11-25T00:00:00Z', prerelease: false, draft: false },
]) })
const fresh = await upd.checkUpdate({ fetchImpl: okFetch, state: readState(), now: Date.parse('2026-11-25T10:00:00Z') })
check('behind detected', fresh.behind === true, fresh.latest + ' vs ' + fresh.version)
check('record offered for saving', fresh.record && fresh.record.latest === nextVersion, fresh.record && fresh.record.latest)
check('notes carried', fresh.notes === '修复若干', fresh.notes)
check('stable release flagged not prerelease', fresh.prerelease === false)

// The release list, not /releases/latest: a prerelease-only list still resolves.
const prereleaseOnly = async () => ({ ok: true, status: 200, json: async () => ([
  { tag_name: 'v0.1.2-alpha.1', html_url: 'https://example.test/a1', body: 'a1', published_at: '2026-11-25T01:00:00Z', prerelease: true },
  { tag_name: 'v0.1.2-alpha.10', html_url: 'https://example.test/a10', body: 'a10', published_at: '2026-11-25T02:00:00Z', prerelease: true },
  { tag_name: 'v0.1.2-alpha.9', html_url: 'https://example.test/a9', body: 'a9', published_at: '2026-11-25T03:00:00Z', prerelease: true },
]) })
const only = await upd.fetchLatest({ fetchImpl: prereleaseOnly })
check('prerelease list picked by full order', only.latest === '0.1.2-alpha.10', only.latest)
check('prerelease flag carried', only.prerelease === true)
check('url follows the pick', only.url === 'https://example.test/a10', only.url)

// A draft must not win, and a tag that is not a version cannot be chosen.
const messy = async () => ({ ok: true, status: 200, json: async () => ([
  { tag_name: 'v0.2.0', draft: true, html_url: 'https://example.test/draft', body: 'x', prerelease: false },
  { tag_name: 'nightly', html_url: 'https://example.test/n', body: 'x', prerelease: false },
  { tag_name: 'v0.1.1-alpha.3', html_url: 'https://example.test/a3', body: 'y', prerelease: true },
]) })
const picked = await upd.fetchLatest({ fetchImpl: messy })
check('draft and unparsable tags skipped', picked.latest === '0.1.1-alpha.3', picked.latest)

writeState({ update: fresh.record })
const cached = await upd.checkUpdate({ state: readState(), now: Date.parse('2026-11-25T11:00:00Z') })
check('cache reused', cached.cached === true && (await upd.checkUpdate({ state: readState(), now: Date.parse('2026-11-25T11:00:00Z'), fetchImpl: async () => { throw new Error('should not run') } })).cached === true)
check('cache not re-saved', cached.record === null)

const forced = await upd.checkUpdate({ fetchImpl: okFetch, state: readState(), now: Date.parse('2026-11-25T11:00:00Z'), force: true })
check('force bypasses cache', forced.cached === false && Boolean(forced.record))

const stale = await upd.checkUpdate({ fetchImpl: async () => { throw new Error('connect timeout') }, state: readState(), now: Date.parse('2026-11-26T23:00:00Z') })
check('stale cache survives failure', stale.cached === true && stale.error === 'connect timeout', JSON.stringify(stale))

rmSync(process.env.HW_STATE_FILE, { force: true })
writeFileSync(process.env.HW_STATE_FILE, JSON.stringify({ method: true, corpus: true }) + '\n')
const cold = await upd.checkUpdate({ fetchImpl: async () => ({ ok: false, status: 403, json: async () => ({}) }), state: readState(), now: Date.parse('2026-11-27T00:00:00Z') })
check('failure without cache reports error', cold.behind === false && /403/.test(cold.error), JSON.stringify(cold))

const saved = writeState({ update: { latest: '0.0.10', prerelease: true, url: 'https://x', notes: 'n', checkedAt: '2026-11-27T00:00:00Z', junk: 1 } })
check('update persisted', saved.update.latest === '0.0.10')
check('prerelease persisted', saved.update.prerelease === true)
check('unknown keys dropped', saved.update.junk === undefined)
check('state file keeps update', readState().update.latest === '0.0.10')
const cleared = writeState({ update: null })
check('update can be cleared', cleared.update === null)

rmSync(dir, { recursive: true, force: true })
console.log('update: ' + pass + '/' + (pass + fails.length) + ' checks passed')
for (const line of fails) console.log('FAIL ' + line)
process.exit(fails.length ? 1 : 0)
