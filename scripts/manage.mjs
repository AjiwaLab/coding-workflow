import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, rmdirSync, unlinkSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'

const root = fileURLToPath(new URL('../', import.meta.url))
const [action, target, project, option, ...extra] = process.argv.slice(2)
const platforms = new Map([['codex', '.agents'], ['claude', '.claude'], ['antigravity', '.agents'], ['cursor', '.cursor']])
const targets = target === 'all' ? ['codex', 'claude', 'cursor'] : [target]
if (!['install', 'uninstall'].includes(action) || !targets.every(t => platforms.has(t)) || !project ||
    (option !== undefined && option !== '--workers') || extra.length || (option && !['codex', 'claude', 'all'].includes(target))) {
  throw Error('Usage: node scripts/manage.mjs install|uninstall codex|claude|antigravity|cursor|all PROJECT [--workers for codex, claude or all]')
}
const base = realpathSync(resolve(project))
const files = new Map()
const dirs = new Set()
const packageDirs = new Set()
const roles = ['architect', 'ask', 'code', 'debug', 'orchestrator']

function checkDir(dir) {
  if (dir === base || dirs.has(dir)) return
  checkDir(dirname(dir))
  const stat = lstatSync(dir, { throwIfNoEntry: false })
  if (stat && !stat.isDirectory()) throw Error('Unsafe directory: ' + dir)
  dirs.add(dir)
}

function add(path, data) {
  checkDir(dirname(path))
  files.set(path, data)
}

function include(source, destination) {
  packageDirs.add(destination)
  for (const entry of readdirSync(source, { withFileTypes: true })) {
    const from = join(source, entry.name)
    const to = join(destination, entry.name)
    if (entry.isDirectory()) include(from, to)
    else if (entry.isFile() && entry.name === 'SKILL.md') {
      // Standalone installs keep shared files inside each skill for compatibility with 0.2.0.
      const text = readFileSync(from, 'utf8').replaceAll('](../../shared/', '](shared/').replaceAll('](../../templates/', '](templates/')
      add(to, Buffer.from(text))
    }
    else if (entry.isFile() && entry.name.endsWith('.md')) add(to, readFileSync(from))
    else throw Error('Unexpected source: ' + from)
  }
}

function collect(platform) {
  const start = files.size
  const workers = Boolean(option) && ['codex', 'claude'].includes(platform)
  const skills = join(base, platforms.get(platform), 'skills')
  for (const role of roles) {
    const name = 'noz-' + role
    const dest = join(skills, name)
    checkDir(dest)
    if (action === 'install' && existsSync(dest)) throw Error('Already exists: ' + dest)
    include(join(root, 'skills', name), dest)
    for (const folder of ['shared', 'templates']) include(join(root, folder), join(dest, folder))
    for (const doc of ['LICENSE', 'ATTRIBUTION.md']) add(join(dest, doc), readFileSync(join(root, doc)))
    if (workers && role !== 'orchestrator') {
      const profile = name + (platform === 'codex' ? '.toml' : '.md')
      add(join(base, '.' + platform, 'agents', profile),
        readFileSync(join(root, 'integrations', platform, profile)))
    }
  }

  const manifest = join(skills, 'noz-orchestrator', '.noz-install.json')
  const digest = createHash('sha256')
  for (const [path, data] of [...files].slice(start).sort(([a], [b]) => a.localeCompare(b))) {
    digest.update(JSON.stringify([path.slice(base.length), data.length])).update(data)
  }
  add(manifest, Buffer.from(JSON.stringify({ workers, digest: digest.digest('hex') })))
}

for (const platform of targets) collect(platform)

for (const [path, data] of files) {
  const stat = lstatSync(path, { throwIfNoEntry: false })
  if (action === 'install' ? stat : !stat?.isFile() || !readFileSync(path).equals(data)) {
    throw Error('Refusing to overwrite or remove a missing or changed file: ' + path)
  }
}

if (action === 'install') {
  for (const dir of dirs) mkdirSync(dir, { recursive: true })
  for (const [path, data] of files) writeFileSync(path, data, { flag: 'wx' })
} else {
  for (const path of files.keys()) unlinkSync(path)
  for (const dir of [...packageDirs].reverse()) {
    if (!readdirSync(dir).length) rmdirSync(dir)
  }
}
console.log(action, target, base, roles.length, 'skills', option ? 'and ' + (target === 'all' ? 8 : 4) + ' worker profiles' : '')
