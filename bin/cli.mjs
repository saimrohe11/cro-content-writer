#!/usr/bin/env node
/**
 * bin/cli.mjs — Universal CLI & multi-agent skill installer for cro-content-writer.
 * Zero external runtime dependencies (Node.js >= 18 built-in ESM modules only).
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import readline from 'node:readline/promises';
import { fileURLToPath } from 'node:url';
import { runCli as runLintCli } from '../scripts/cro-lint.mjs';
import { validateRepository } from '../scripts/validate-skill.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PACKAGE_ROOT = path.resolve(__dirname, '..');

function copyTree(srcDir, destDir) {
  fs.rmSync(destDir, { recursive: true, force: true });
  fs.mkdirSync(destDir, { recursive: true });
  let count = 0;
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const src = path.join(srcDir, entry.name);
    const dest = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      count += copyTree(src, dest);
    } else if (entry.isFile()) {
      fs.copyFileSync(src, dest);
      count += 1;
    }
  }
  return count;
}

function copySingleFile(srcFile, destFile) {
  fs.mkdirSync(path.dirname(destFile), { recursive: true });
  fs.copyFileSync(srcFile, destFile);
}

function installForTarget(target, scope, projectRoot) {
  const homeDir = os.homedir();
  const canonicalSkillDir = path.join(PACKAGE_ROOT, 'skills', 'cro-content-writer');
  const actions = [];

  if (target === 'claude') {
    const destSkill = scope === 'global'
      ? path.join(homeDir, '.claude', 'skills', 'cro-content-writer')
      : path.join(projectRoot, '.claude', 'skills', 'cro-content-writer');
    const files = copyTree(canonicalSkillDir, destSkill);
    actions.push(`Claude Code skill -> ${destSkill} (${files} files)`);
  }

  if (target === 'antigravity') {
    if (scope === 'global') {
      const destSkill = path.join(homeDir, '.gemini', 'antigravity', 'skills', 'cro-content-writer');
      const files = copyTree(canonicalSkillDir, destSkill);
      actions.push(`Antigravity global skill -> ${destSkill} (${files} files)`);
    } else {
      const destSkill = path.join(projectRoot, '.agent', 'skills', 'cro-content-writer');
      const files = copyTree(canonicalSkillDir, destSkill);
      actions.push(`Antigravity project skill -> ${destSkill} (${files} files)`);

      const rulesSrc = path.join(PACKAGE_ROOT, '.agent', 'rules', 'cro-anti-slop.md');
      if (fs.existsSync(rulesSrc)) {
        const rulesDest = path.join(projectRoot, '.agent', 'rules', 'cro-anti-slop.md');
        copySingleFile(rulesSrc, rulesDest);
        actions.push(`Antigravity rule -> ${rulesDest}`);
      }

      const wfSrcDir = path.join(PACKAGE_ROOT, '.agent', 'workflows');
      if (fs.existsSync(wfSrcDir)) {
        for (const wf of fs.readdirSync(wfSrcDir)) {
          if (!wf.endsWith('.md')) continue;
          const wfDest = path.join(projectRoot, '.agent', 'workflows', wf);
          copySingleFile(path.join(wfSrcDir, wf), wfDest);
          actions.push(`Antigravity workflow -> ${wfDest}`);
        }
      }
    }
  }

  if (target === 'cursor') {
    const destBase = scope === 'global' ? path.join(homeDir, '.cursor') : path.join(projectRoot, '.cursor');
    const mdcSrc = path.join(PACKAGE_ROOT, '.cursor', 'rules', 'cro-content-writer.mdc');
    const mdcDest = path.join(destBase, 'rules', 'cro-content-writer.mdc');
    copySingleFile(mdcSrc, mdcDest);
    actions.push(`Cursor MDC rule -> ${mdcDest}`);

    const skillDest = path.join(destBase, 'skills', 'cro-content-writer');
    const files = copyTree(canonicalSkillDir, skillDest);
    actions.push(`Cursor skill references -> ${skillDest} (${files} files)`);
  }

  if (target === 'codex') {
    const destSkill = scope === 'global'
      ? path.join(homeDir, '.codex', 'skills', 'cro-content-writer')
      : path.join(projectRoot, '.agents', 'skills', 'cro-content-writer');
    const files = copyTree(canonicalSkillDir, destSkill);
    actions.push(`Codex / OpenCode skill -> ${destSkill} (${files} files)`);

    if (scope === 'project') {
      const agentsSrc = path.join(PACKAGE_ROOT, 'AGENTS.md');
      const agentsDest = path.join(projectRoot, 'AGENTS.md');
      if (path.resolve(agentsSrc) !== path.resolve(agentsDest) && fs.existsSync(agentsSrc)) {
        copySingleFile(agentsSrc, agentsDest);
        actions.push(`Universal AGENTS.md -> ${agentsDest}`);
      }
    }
  }

  return actions;
}

async function promptInstallOptions() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    console.log('\ncro-content-writer Installer\n');
    const targetAnswer = (await rl.question('Target agent [claude | antigravity | cursor | codex | all] (default: all): ')).trim().toLowerCase() || 'all';
    const scopeAnswer = (await rl.question('Install scope [project | global] (default: project): ')).trim().toLowerCase() || 'project';
    return { target: targetAnswer, scope: scopeAnswer };
  } finally {
    rl.close();
  }
}

function parseInstallFlags(args) {
  let target = null;
  let scope = 'project';
  let projectRoot = process.cwd();

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--target' && args[i + 1]) target = args[++i].toLowerCase();
    else if (arg.startsWith('--target=')) target = arg.split('=')[1].toLowerCase();
    else if (arg === '--scope' && args[i + 1]) scope = args[++i].toLowerCase();
    else if (arg.startsWith('--scope=')) scope = arg.split('=')[1].toLowerCase();
    else if (arg === '--dir' && args[i + 1]) projectRoot = path.resolve(args[++i]);
    else if (arg.startsWith('--dir=')) projectRoot = path.resolve(arg.split('=')[1]);
  }
  return { target, scope, projectRoot };
}

function printHelp() {
  console.log(`cro-content-writer CLI (v1.0.0)

Usage:
  cro-content-writer install [--target claude|antigravity|cursor|codex|all] [--scope project|global] [--dir <path>]
  cro-content-writer lint <file> [--audience b2c|b2b|technical] [--min-score <0-100>] [--json] [--no-color]
  cro-content-writer validate
  cro-content-writer --help

Examples:
  node bin/cli.mjs install --target all --scope project
  node bin/cli.mjs install --target claude --scope global
  node bin/cli.mjs lint draft.md --audience b2b --min-score 80
  node bin/cli.mjs validate`);
}

async function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command || command === '-h' || command === '--help') {
    printHelp();
    process.exit(0);
  }

  if (command === 'lint') {
    const code = await runLintCli(args.slice(1));
    process.exit(code);
  }

  if (command === 'validate') {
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
    process.exit(0);
  }

  if (command === 'install') {
    let { target, scope, projectRoot } = parseInstallFlags(args.slice(1));
    if (!target) {
      if (process.stdin.isTTY) {
        const prompted = await promptInstallOptions();
        target = prompted.target;
        scope = prompted.scope;
      } else {
        target = 'all';
      }
    }

    const validTargets = ['claude', 'antigravity', 'cursor', 'codex', 'all'];
    const validScopes = ['project', 'global'];
    if (!validTargets.includes(target)) {
      console.error(`Error: Invalid --target "${target}". Choose one of: ${validTargets.join(', ')}`);
      process.exit(1);
    }
    if (!validScopes.includes(scope)) {
      console.error(`Error: Invalid --scope "${scope}". Choose "project" or "global".`);
      process.exit(1);
    }

    const targets = target === 'all' ? ['claude', 'antigravity', 'cursor', 'codex'] : [target];
    const allActions = [];
    for (const t of targets) {
      allActions.push(...installForTarget(t, scope, projectRoot));
    }

    console.log(`\nInstalled cro-content-writer (scope: ${scope}):`);
    for (const line of allActions) {
      console.log(`  - ${line}`);
    }
    console.log('\nDone. Next: run "node scripts/cro-lint.mjs <draft.md>" to lint conversion copy.\n');
    process.exit(0);
  }

  console.error(`Unknown command: ${command}\n`);
  printHelp();
  process.exit(1);
}

main().catch((err) => {
  console.error(`Fatal error: ${err.message}`);
  process.exit(1);
});
