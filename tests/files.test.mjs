// Checks that need no server. Run from the top folder: node --test tests/*.test.mjs
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (name) => readFileSync(root + name, 'utf8');
const flows = readdirSync(`${root}workhorse-setup/n8n-workflows`).filter((name) => name.endsWith('.json'));

test('every set-up script has no syntax error', () => {
  const scripts = readdirSync(`${root}workhorse-setup`).filter((name) => name.endsWith('.sh'));
  assert.ok(scripts.length > 0);
  for (const name of scripts) {
    const result = spawnSync('bash', ['-n', `${root}workhorse-setup/${name}`], { encoding: 'utf8' });
    assert.equal(result.status, 0, `${name}: ${result.stderr}`);
  }
});

test('every workflow can be read, and each of its connections joins two steps that exist', () => {
  assert.ok(flows.length > 0);
  for (const name of flows) {
    const flow = JSON.parse(read(`workhorse-setup/n8n-workflows/${name}`));
    const steps = new Set(flow.nodes.map((node) => node.name));
    assert.equal(steps.size, flow.nodes.length, `${name} has two steps with one name`);
    for (const [from, outputs] of Object.entries(flow.connections)) {
      assert.ok(steps.has(from), `${name}: no step called ${from}`);
      for (const target of Object.values(outputs).flat(2)) {
        assert.ok(!target || steps.has(target.node), `${name}: no step called ${target?.node}`);
      }
    }
  }
});

test('the example settings hold placeholders, never a real password', () => {
  const secrets = read('workhorse-setup/.env.example').match(/^[A-Z0-9_]*(PASSWORD|SECRET|TOKEN|KEY)=.*$/gm) ?? [];
  assert.ok(secrets.length > 0);
  for (const line of secrets) assert.match(line, /=\s*(changeme|your|<|#|$)/i, line.split('=')[0]);
});

test('Veo Studio has no syntax error, and its page loads the script and the styles', () => {
  assert.doesNotThrow(() => new vm.Script(read('veo-studio/app.js')));
  const page = read('veo-studio/index.html');
  assert.match(page, /app\.js/);
  assert.match(page, /styles\.css/);
});
