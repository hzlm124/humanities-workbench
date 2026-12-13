/**
 * Local media work: probe ffmpeg, extract audio, lift subtitle tracks, remux.
 *
 * ffmpeg is looked up in this order: HW_FFMPEG, the data dir's bin/, PATH, then a few
 * common install locations. When it is missing, probe() says so and the tool tells the
 * model to install it — a silent empty result would be worse than a clear message.
 */
import { existsSync, mkdirSync } from 'node:fs'
import { join, isAbsolute } from 'node:path'
import { homedir } from 'node:os'
import { spawnSync } from 'node:child_process'

export const MEDIA_DIR = join(homedir(), '.dsh', 'humanities-workbench', 'media')
const BIN_DIR = join(homedir(), '.dsh', 'humanities-workbench', 'bin')
const EXE = process.platform === 'win32' ? 'ffmpeg.exe' : 'ffmpeg'

function candidates() {
  const list = []
  const env = String(process.env.HW_FFMPEG || process.env.FFMPEG_PATH || '').trim()
  if (env) list.push(env)
  list.push(join(BIN_DIR, EXE), join(BIN_DIR, 'ffmpeg'))
  if (process.platform === 'win32') {
    list.push('C:\\ffmpeg\\bin\\ffmpeg.exe', 'D:\\ffmpeg\\bin\\ffmpeg.exe')
    list.push(join(homedir(), 'scoop', 'shims', 'ffmpeg.exe'))
    list.push(join(process.env.LOCALAPPDATA || '', 'Microsoft', 'WinGet', 'Links', 'ffmpeg.exe'))
  } else {
    list.push('/usr/bin/ffmpeg', '/usr/local/bin/ffmpeg', '/opt/homebrew/bin/ffmpeg')
  }
  return list
}

let cache = null

function versionOf(bin) {
  try {
    const r = spawnSync(bin, ['-version'], { encoding: 'utf8', timeout: 8000, windowsHide: true })
    if (r.status === 0) return String(r.stdout || '').split(/\r?\n/)[0].slice(0, 120)
  } catch { /* not this one */ }
  return ''
}

/** { found, path, version, source } — cached for the process. */
export function probe(refresh = false) {
  if (cache && !refresh) return cache
  for (const bin of candidates()) {
    if (!bin) continue
    if (isAbsolute(bin) && !existsSync(bin)) continue
    const version = versionOf(bin)
    if (version) {
      cache = { found: true, path: bin, version, source: bin.startsWith(BIN_DIR) ? 'bin-dir' : (String(process.env.HW_FFMPEG || '') && bin === process.env.HW_FFMPEG ? 'env' : 'path') }
      return cache
    }
  }
  const onPath = versionOf('ffmpeg')
  if (onPath) { cache = { found: true, path: 'ffmpeg', version: onPath, source: 'path' }; return cache }
  cache = { found: false, path: '', version: '', source: 'none', hint: '把 ffmpeg.exe 放到 ' + BIN_DIR + '，或设环境变量 HW_FFMPEG 指向它' }
  return cache
}

function run(args, timeoutMs = 180000) {
  const ff = probe()
  if (!ff.found) throw new Error('未找到 ffmpeg。' + (ff.hint || ''))
  const r = spawnSync(ff.path, args, { encoding: 'utf8', timeout: timeoutMs, windowsHide: true, maxBuffer: 8 * 1024 * 1024 })
  const ok = r.status === 0
  return { ok, status: r.status, stdout: String(r.stdout || '').slice(-2000), stderr: String(r.stderr || '').slice(-3000) }
}

function targetPath(output, fallbackName) {
  mkdirSync(MEDIA_DIR, { recursive: true })
  const out = String(output || '').trim()
  if (!out) return join(MEDIA_DIR, fallbackName)
  return isAbsolute(out) ? out : join(MEDIA_DIR, out)
}

function baseName(input) {
  const raw = String(input || '').split('?')[0]
  const name = raw.split(/[\\/]/).pop() || 'media'
  return name.replace(/\.[^.]+$/, '') || 'media'
}

/** Audio only, transcoded to mp3/m4a/wav. */
export function extractAudio(input, output, options = {}) {
  const format = String(options.format || 'mp3').toLowerCase()
  const codec = format === 'wav' ? ['-acodec', 'pcm_s16le'] : format === 'm4a' ? ['-acodec', 'aac', '-b:a', '128k'] : ['-acodec', 'libmp3lame', '-b:a', '128k']
  const out = targetPath(output, baseName(input) + '.' + format)
  const r = run(['-y', '-i', String(input), '-vn', ...codec, out])
  return { ok: r.ok, output: out, format, stderr: r.ok ? '' : r.stderr }
}

/** First subtitle stream, converted to srt. */
export function extractSubs(input, output) {
  const out = targetPath(output, baseName(input) + '.srt')
  const r = run(['-y', '-i', String(input), '-map', '0:s:0', '-c:s', 'srt', out])
  return { ok: r.ok, output: out, stderr: r.ok ? '' : (r.stderr.includes('matches no streams') ? '这个文件没有内嵌字幕流' : r.stderr) }
}

/** Remux without re-encoding (fast, lossless). */
export function remux(input, output) {
  const ext = (String(input).match(/\.[a-z0-9]+$/i) || ['.mp4'])[0]
  const out = targetPath(output, baseName(input) + '-remux' + ext)
  const r = run(['-y', '-i', String(input), '-c', 'copy', out])
  return { ok: r.ok, output: out, stderr: r.ok ? '' : r.stderr }
}
