import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const tmp = mkdtempSync(join(root, 'test project '))
const read = file => readFileSync(file, 'utf8')
const roles = ['architect', 'ask', 'code', 'debug', 'orchestrator']
const names = roles.map(role => 'noz-' + role)
const run = (ok, ...args) => {
  const result = spawnSync(process.execPath, [join(root, 'scripts/manage.mjs'), ...args], {encoding: 'utf8'})
  assert.equal(result.status, ok ? 0 : 1, result.stderr || args.join(' '))
  if (!ok) assert.match(result.stderr, /Already exists|Refusing|Usage|Unsafe directory/)
}

try {
  assert.deepEqual(readdirSync(join(root, 'skills')).sort(), names)
  for (const role of roles) {
    const cases = read(join(root, 'evals', role, 'cases.md'))
    assert.equal(cases.split('\n').filter(line => line.startsWith('|')).length, 4)
  }
  run(false, 'install', 'unknown', tmp)
  run(false, 'install', 'antigravity', tmp, '--workers')
  for (const target of ['codex', 'claude', 'antigravity']) {
    const project = join(tmp, target)
    mkdirSync(project)
    const args = [target, project]
    const skills = join(project, target === 'claude' ? '.claude' : '.agents', 'skills')
    const workers = join(project, '.' + target, 'agents')
    if (target !== 'antigravity') args.push('--workers')
    run(true, 'install', ...args)
    assert.deepEqual(readdirSync(skills).sort(), names)
    for (const name of names) {
      const folder = join(skills, name)
      const skill = read(join(folder, 'SKILL.md')).replaceAll('\r', '')
      assert.ok(skill.startsWith('---\nname: ' + name + '\ndescription: '))
      assert.match(skill, /description: [^:\n]+\n---\n/)
      for (const [, path] of skill.matchAll(/\]\(([^)]+)\)/g)) {
        assert.ok(read(join(folder, path)).trim(), path)
      }
      assert.equal(read(join(folder, 'LICENSE')), read(join(root, 'LICENSE')))
    }
    if (args.length === 3) {
      assert.equal(readdirSync(workers).length, 4)
      for (const file of readdirSync(workers)) assert.ok(read(join(workers, file)).includes(file.split('.')[0]))
      run(false, 'uninstall', target, project)
    }
    run(false, 'install', ...args)
    const file = join(skills, 'noz-debug', 'SKILL.md')
    const original = read(file)
    writeFileSync(file, 'local edit')
    run(false, 'uninstall', ...args)
    assert.equal(read(file), 'local edit')
    assert.ok(existsSync(join(skills, 'noz-ask', 'SKILL.md')))
    writeFileSync(file, original)
    run(true, 'uninstall', ...args)
    assert.deepEqual(readdirSync(skills), [])
    if (args.length === 3) assert.deepEqual(readdirSync(workers), [])
    run(true, 'install', target, project)
    const keep = join(skills, 'noz-code', 'personal.md')
    writeFileSync(keep, 'keep')
    run(true, 'uninstall', target, project)
    assert.equal(read(keep), 'keep')
    console.log('PASS', target)
  }
} finally {
  rmSync(tmp, {recursive: true, force: true})
}
