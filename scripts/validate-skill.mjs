#!/usr/bin/env node
/**
 * validate-skill.mjs — Validates Agent Skills standard frontmatter, line budgets,
 * relative markdown links, reference depth, JSON schemas, and Antigravity adapter sync.
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';

const PLACEHOLDER_REGEX = new RegExp(`\\b(?:TO${'DO'}|TB${'D'}|FIX${'ME'})\\b|\\.\\.\\.add more here`, 'i');

/**
 * Parse minimal YAML frontmatter key/value fields without external libraries.
 */
export function parseYamlFrontmatter(markdown) {
  const normalized = markdown.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return null;

  const rawYaml = match[1];
  const body = match[2];
  const fields = {};
  let currentBlock = null;

  for (const line of rawYaml.split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const nested = line.match(/^\s{2,}([A-Za-z0-9_-]+):\s*(.*)$/);
    if (nested && currentBlock) {
      if (typeof fields[currentBlock] !== 'object' || fields[currentBlock] === null) {
        fields[currentBlock] = {};
      }
      fields[currentBlock][nested[1]] = nested[2].replace(/^["']|["']$/g, '').trim();
      continue;
    }
    const top = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (top) {
      const key = top[1];
      const val = top[2].trim();
      if (!val) {
        currentBlock = key;
        fields[key] = {};
      } else {
        currentBlock = null;
        fields[key] = val.replace(/^["']|["']$/g, '').trim();
      }
    }
  }

  return { fields, body, totalLines: normalized.split('\n').length, bodyLines: body.split('\n').length };
}

function collectMarkdownLinks(markdownText) {
  const links = [];
  const regex = /\[[^\]]+\]\(([^)#\s]+)(?:#[^)]+)?\)/g;
  let m;
  while ((m = regex.exec(markdownText)) !== null) {
    const target = m[1];
    if (/^(?:https?:|mailto:|conversation:|customization:)/i.test(target)) continue;
    links.push(target);
  }
  return links;
}

function validateJsonFile(repoRoot, relPath, checkFn) {
  const fullPath = path.join(repoRoot, relPath);
  const errors = [];
  if (!fs.existsSync(fullPath)) {
    return [`Missing JSON file: ${relPath}`];
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
    if (checkFn) {
      errors.push(...checkFn(parsed, relPath));
    }
  } catch (err) {
    errors.push(`Invalid JSON in ${relPath}: ${err.message}`);
  }
  return errors;
}

export function validateRepository(repoRoot = process.cwd()) {
  const errors = [];
  const checks = [];

  // 1. Canonical SKILL.md validation
  const skillDir = path.join(repoRoot, 'skills', 'cro-content-writer');
  const skillPath = path.join(skillDir, 'SKILL.md');
  if (!fs.existsSync(skillPath)) {
    errors.push('Missing canonical skill file: skills/cro-content-writer/SKILL.md');
  } else {
    const rawSkill = fs.readFileSync(skillPath, 'utf8');
    const fm = parseYamlFrontmatter(rawSkill);
    if (!fm) {
      errors.push('skills/cro-content-writer/SKILL.md is missing valid YAML frontmatter.');
    } else {
      for (const reqKey of ['name', 'description', 'license']) {
        if (!fm.fields[reqKey]) {
          errors.push(`SKILL.md frontmatter missing required key: ${reqKey}`);
        }
      }
      if (fm.fields.name && fm.fields.name !== 'cro-content-writer') {
        errors.push(`SKILL.md frontmatter name "${fm.fields.name}" must match directory "cro-content-writer".`);
      }
      if (fm.fields.description && fm.fields.description.length >= 300) {
        errors.push(`SKILL.md description length (${fm.fields.description.length}) must be under 300 chars.`);
      }
      if (fm.bodyLines > 380) {
        errors.push(`SKILL.md body line count (${fm.bodyLines}) exceeds strict 380-line budget.`);
      }
      checks.push(`SKILL.md frontmatter valid (${fm.bodyLines} body lines, ${fm.fields.description?.length || 0} description chars)`);

      for (const relLink of collectMarkdownLinks(rawSkill)) {
        const resolved = path.resolve(skillDir, relLink);
        if (!fs.existsSync(resolved)) {
          errors.push(`Broken relative link in SKILL.md: ${relLink}`);
        }
      }
    }
  }

  // 2. README.md relative link checks
  const readmePath = path.join(repoRoot, 'README.md');
  if (fs.existsSync(readmePath)) {
    const readmeText = fs.readFileSync(readmePath, 'utf8');
    for (const relLink of collectMarkdownLinks(readmeText)) {
      const resolved = path.resolve(repoRoot, relLink);
      if (!fs.existsSync(resolved)) {
        errors.push(`Broken relative link in README.md: ${relLink}`);
      }
    }
    checks.push('README.md internal links verified');
  }

  // 3. Reference files depth & zero-placeholder audit
  const refsDir = path.join(skillDir, 'references');
  if (!fs.existsSync(refsDir)) {
    errors.push('Missing directory: skills/cro-content-writer/references/');
  } else {
    const refFiles = fs.readdirSync(refsDir).filter((f) => f.endsWith('.md')).sort();
    if (refFiles.length !== 9) {
      errors.push(`Expected 9 reference playbooks in references/, found ${refFiles.length}`);
    }
    for (const file of refFiles) {
      const content = fs.readFileSync(path.join(refsDir, file), 'utf8');
      const lineCount = content.replace(/\r\n/g, '\n').split('\n').length;
      if (lineCount < 100) {
        errors.push(`Reference file ${file} has ${lineCount} lines (minimum 100 required).`);
      }
      if (PLACEHOLDER_REGEX.test(content)) {
        errors.push(`Placeholder text detected in references/${file}.`);
      }
    }
    checks.push(`${refFiles.length} reference playbooks verified (>= 100 lines, zero placeholders)`);
  }

  // 4. Templates existence & zero-placeholder check
  const templatesDir = path.join(skillDir, 'templates');
  if (!fs.existsSync(templatesDir)) {
    errors.push('Missing directory: skills/cro-content-writer/templates/');
  } else {
    const tmplFiles = fs.readdirSync(templatesDir).filter((f) => f.endsWith('.md'));
    for (const file of tmplFiles) {
      const content = fs.readFileSync(path.join(templatesDir, file), 'utf8');
      if (PLACEHOLDER_REGEX.test(content)) {
        errors.push(`Placeholder text detected in templates/${file}.`);
      }
    }
    checks.push(`${tmplFiles.length} templates verified`);
  }

  // 5. JSON schema checks
  errors.push(...validateJsonFile(repoRoot, 'package.json', (pkg) => {
    const errs = [];
    if (pkg.type !== 'module') errs.push('package.json must specify "type": "module".');
    if (pkg.dependencies && Object.keys(pkg.dependencies).length > 0) {
      errs.push('package.json must have zero runtime dependencies.');
    }
    return errs;
  }));

  errors.push(...validateJsonFile(repoRoot, '.claude-plugin/plugin.json', (pl) => {
    const errs = [];
    for (const k of ['name', 'version', 'description', 'skills']) {
      if (!pl[k]) errs.push(`.claude-plugin/plugin.json missing required key: ${k}`);
    }
    return errs;
  }));

  errors.push(...validateJsonFile(repoRoot, '.claude-plugin/marketplace.json', (mp) => {
    const errs = [];
    if (!mp.name || !Array.isArray(mp.plugins) || mp.plugins.length === 0) {
      errs.push('.claude-plugin/marketplace.json must define name and non-empty plugins array.');
    }
    return errs;
  }));

  errors.push(...validateJsonFile(repoRoot, 'evals/rubric.json', (rubric) => {
    const errs = [];
    if (!Array.isArray(rubric.criteria)) {
      errs.push('evals/rubric.json must contain a criteria array.');
    } else {
      const sum = rubric.criteria.reduce((acc, item) => acc + (item.weight || 0), 0);
      if (sum !== 100) errs.push(`evals/rubric.json weights sum to ${sum} (expected 100).`);
    }
    return errs;
  }));

  errors.push(...validateJsonFile(repoRoot, 'evals/benchmark-cases.json', (cases) => {
    const errs = [];
    if (!Array.isArray(cases.cases) || cases.cases.length < 10) {
      errs.push('evals/benchmark-cases.json must contain at least 10 benchmark cases.');
    } else {
      for (const c of cases.cases) {
        if (!c.id || !c.channel || !c.prompt || !Array.isArray(c.required_reference_files)) {
          errs.push(`Benchmark case missing required schema fields: ${JSON.stringify(c)}`);
        }
      }
    }
    return errs;
  }));

  // 6. Antigravity .agent/skills/cro-content-writer sync parity check
  const syncedSkillPath = path.join(repoRoot, '.agent', 'skills', 'cro-content-writer', 'SKILL.md');
  if (!fs.existsSync(syncedSkillPath)) {
    errors.push('Missing synced adapter: .agent/skills/cro-content-writer/SKILL.md (run node scripts/sync-adapters.mjs)');
  } else if (fs.existsSync(skillPath)) {
    const canonicalBytes = fs.readFileSync(skillPath);
    const syncedBytes = fs.readFileSync(syncedSkillPath);
    if (!canonicalBytes.equals(syncedBytes)) {
      errors.push('Sync drift: .agent/skills/cro-content-writer/SKILL.md differs from skills/cro-content-writer/SKILL.md');
    } else {
      checks.push('.agent/skills/cro-content-writer/SKILL.md is byte-for-byte in sync');
    }
  }

  return { ok: errors.length === 0, errors, checks };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href;
if (isMain) {
  const result = validateRepository(process.cwd());
  for (const check of result.checks) {
    console.log(`[PASS] ${check}`);
  }
  if (!result.ok) {
    for (const err of result.errors) {
      console.error(`[FAIL] ${err}`);
    }
    process.exit(1);
  }
  console.log('\nAll repository validation checks passed.');
}
