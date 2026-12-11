#!/usr/bin/env node
/**
 * sync-adapters.mjs — Cleanly syncs canonical skills/cro-content-writer/
 * into .agent/skills/cro-content-writer/ for Google Antigravity discovery.
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';

function copyDirectoryClean(srcDir, destDir) {
  fs.rmSync(destDir, { recursive: true, force: true });
  fs.mkdirSync(destDir, { recursive: true });

  let count = 0;
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      count += copyDirectoryClean(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
      count += 1;
    }
  }
  return count;
}

export function syncAdapters(repoRoot = process.cwd()) {
  const srcDir = path.join(repoRoot, 'skills', 'cro-content-writer');
  const destDir = path.join(repoRoot, '.agent', 'skills', 'cro-content-writer');

  if (!fs.existsSync(srcDir)) {
    throw new Error(`Canonical skill directory not found: ${srcDir}`);
  }

  const copiedFiles = copyDirectoryClean(srcDir, destDir);
  return { srcDir, destDir, copiedFiles };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href;
if (isMain) {
  const res = syncAdapters(process.cwd());
  console.log(`Synced ${res.copiedFiles} file(s) from skills/cro-content-writer -> .agent/skills/cro-content-writer`);
}
