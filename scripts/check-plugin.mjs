import assert from 'node:assert/strict'
import { readFileSync, readdirSync, realpathSync } from 'node:fs'
import { dirname, join, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = realpathSync(process.argv[2] || fileURLToPath(new URL('../', import.meta.url)))
const read = path => readFileSync(join(root, path), 'utf8')
const json = path => JSON.parse(read(path))
const plugin = json('plugin.json')
assert.equal(plugin.$schema, 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json')
assert.equal(plugin.name, 'noz-coding-agentic')
assert.match(plugin.version, /^\d+\.\d+\.\d+$/)
assert.ok(plugin.description && plugin.author.name)
assert.equal(plugin.license, 'Apache-2.0')
for (const host of ['claude', 'codex', 'cursor']) {
  const manifest = json('.' + host + '-plugin/plugin.json')
  for (const key of ['name', 'description', 'version', 'author', 'license']) {
    assert.deepEqual(manifest[key], plugin[key], host + ' ' + key)
  }
  if (host === 'codex') assert.equal(manifest.skills, './skills/')
}

const claude = json('.claude-plugin/marketplace.json')
const codex = json('.agents/plugins/marketplace.json')
for (const catalog of [claude, codex]) {
  assert.equal(catalog.name, 'noz')
  assert.equal(catalog.plugins.length, 1)
  assert.equal(catalog.plugins[0].name, plugin.name)
}
assert.equal(claude.plugins[0].version, plugin.version)
assert.equal(claude.plugins[0].source, './')
assert.deepEqual(codex.plugins[0].source, {source: 'local', path: './'})
assert.equal(codex.plugins[0].policy.installation, 'AVAILABLE')
for (const path of ['LICENSE', 'ATTRIBUTION.md', 'README.md']) assert.ok(read(path).trim())
const skills = ['noz-architect', 'noz-ask', 'noz-code', 'noz-debug', 'noz-orchestrator']
assert.deepEqual(readdirSync(join(root, 'skills')).sort(), skills)
for (const skill of skills) {
  const file = join('skills', skill, 'SKILL.md')
  const content = read(file).replaceAll('\r', '')
  if (skill === 'noz-code' || skill === 'noz-debug') {
    assert.ok(content.includes('](../../shared/behavior-checks.md)'), skill)
  }
  assert.equal(content.split('\n')[1], 'name: ' + skill)
  assert.match(content, /^---\nname: [a-z-]+\ndescription: [^:\n]+\n---\n/)
  for (const [, link] of content.matchAll(/\]\(([^)]+)\)/g)) {
    const path = realpathSync(join(root, dirname(file), link))
    assert.ok(path.startsWith(root + sep), link)
    assert.ok(readFileSync(path, 'utf8').trim(), link)
  }
}
console.log('PASS', plugin.name, plugin.version, 'manifests, catalogs and skill references')
