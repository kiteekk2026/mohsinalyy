import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');

function readRepoFile(path) {
  return readFileSync(join(repoRoot, path), 'utf8');
}

test('README contains the live demo link', () => {
  const readme = readRepoFile('README.md');
  assert.ok(readme.includes('https://mohsinalyy.vercel.app'));
});

test('CI workflow runs the production build', () => {
  const workflow = readRepoFile('.github/workflows/ci.yml');
  assert.ok(workflow.includes('pnpm build'));
});

test('documentation files exist and are non-empty', () => {
  for (const path of [
    'docs/architecture.md',
    'docs/testing.md',
    'docs/deployment.md',
  ]) {
    assert.ok(readRepoFile(path).trim().length > 0, `${path} should not be empty`);
  }
});

test('package.json has build and dev scripts', () => {
  const packageJson = JSON.parse(readRepoFile('package.json'));
  assert.ok(packageJson.scripts?.build, 'build script should exist');
  assert.ok(packageJson.scripts?.dev, 'dev script should exist');
});
