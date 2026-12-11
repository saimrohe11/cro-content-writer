import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseYamlFrontmatter, validateRepository } from '../scripts/validate-skill.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

describe('Repository Structure & Integrity', () => {
  it('passes full validateRepository() checks with zero errors', () => {
    const result = validateRepository(REPO_ROOT);
    assert.equal(result.ok, true, `Validation errors:\n${result.errors.join('\n')}`);
    assert.equal(result.errors.length, 0);
  });

  it('keeps canonical SKILL.md strictly under 380 lines and description under 300 chars', () => {
    const skillPath = path.join(REPO_ROOT, 'skills', 'cro-content-writer', 'SKILL.md');
    const raw = fs.readFileSync(skillPath, 'utf8');
    const fm = parseYamlFrontmatter(raw);

    assert.ok(fm, 'Expected valid YAML frontmatter in SKILL.md');
    assert.equal(fm.fields.name, 'cro-content-writer');
    assert.equal(fm.fields.license, 'MIT');
    assert.ok(fm.fields.description.length > 50 && fm.fields.description.length < 300);
    assert.ok(fm.totalLines < 380, `Total lines (${fm.totalLines}) should be < 380`);
  });

  it('ships all 9 practitioner references at >= 150 lines each', () => {
    const refsDir = path.join(REPO_ROOT, 'skills', 'cro-content-writer', 'references');
    const files = fs.readdirSync(refsDir).filter((f) => f.endsWith('.md')).sort();
    assert.equal(files.length, 9);

    for (const file of files) {
      const lines = fs.readFileSync(path.join(refsDir, file), 'utf8').replace(/\r\n/g, '\n').split('\n').length;
      assert.ok(lines >= 150, `Expected ${file} >= 150 lines, found ${lines}`);
    }
  });

  it('keeps .agent/skills/cro-content-writer byte-for-byte synced with canonical skills/', () => {
    const canonicalDir = path.join(REPO_ROOT, 'skills', 'cro-content-writer');
    const syncedDir = path.join(REPO_ROOT, '.agent', 'skills', 'cro-content-writer');

    const walk = (base, rel = '') => {
      const out = [];
      for (const entry of fs.readdirSync(path.join(base, rel), { withFileTypes: true })) {
        const nextRel = rel ? path.join(rel, entry.name) : entry.name;
        if (entry.isDirectory()) out.push(...walk(base, nextRel));
        else if (entry.isFile()) out.push(nextRel);
      }
      return out.sort();
    };

    const canonicalFiles = walk(canonicalDir);
    const syncedFiles = walk(syncedDir);
    assert.deepEqual(syncedFiles, canonicalFiles);

    for (const relFile of canonicalFiles) {
      const a = fs.readFileSync(path.join(canonicalDir, relFile));
      const b = fs.readFileSync(path.join(syncedDir, relFile));
      assert.equal(a.equals(b), true, `Adapter sync mismatch at ${relFile}`);
    }
  });

  it('declares zero runtime dependencies and valid evals schemas', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'package.json'), 'utf8'));
    assert.equal(pkg.type, 'module');
    assert.equal(Object.keys(pkg.dependencies || {}).length, 0);

    const rubric = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'evals', 'rubric.json'), 'utf8'));
    const totalWeight = rubric.criteria.reduce((sum, c) => sum + c.weight, 0);
    assert.equal(totalWeight, 100);

    const benchmarks = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'evals', 'benchmark-cases.json'), 'utf8'));
    assert.equal(benchmarks.cases.length, 10);
  });

  it('installs cleanly across claude, antigravity, cursor, and codex via bin/cli.mjs', () => {
    const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'cro-cli-test-'));
    try {
      const cliPath = path.join(REPO_ROOT, 'bin', 'cli.mjs');
      const run = spawnSync(
        process.execPath,
        [cliPath, 'install', '--target', 'all', '--scope', 'project', '--dir', tmpRoot],
        { encoding: 'utf8' }
      );
      assert.equal(run.status, 0, `CLI failed:\n${run.stderr}`);
      assert.ok(fs.existsSync(path.join(tmpRoot, '.claude', 'skills', 'cro-content-writer', 'SKILL.md')));
      assert.ok(fs.existsSync(path.join(tmpRoot, '.agent', 'skills', 'cro-content-writer', 'SKILL.md')));
      assert.ok(fs.existsSync(path.join(tmpRoot, '.agent', 'workflows', 'cro-audit.md')));
      assert.ok(fs.existsSync(path.join(tmpRoot, '.cursor', 'rules', 'cro-content-writer.mdc')));
      assert.ok(fs.existsSync(path.join(tmpRoot, '.agents', 'skills', 'cro-content-writer', 'SKILL.md')));
      assert.ok(fs.existsSync(path.join(tmpRoot, 'AGENTS.md')));
    } finally {
      fs.rmSync(tmpRoot, { recursive: true, force: true });
    }
  });
});
