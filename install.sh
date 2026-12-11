#!/usr/bin/env bash
set -euo pipefail

# cro-content-writer one-line POSIX installer (macOS / Linux / Git Bash)
# Installs the canonical skill for Claude Code, Google Antigravity, Cursor, or OpenAI Codex.

TARGET="all"
SCOPE="project"
PROJECT_DIR="$(pwd)"
REPO_SLUG="kordix-global/cro-content-writer"
BRANCH="main"

usage() {
  cat <<'EOF'
Usage: install.sh [OPTIONS]

Options:
  --target <name>   claude | antigravity | cursor | codex | all (default: all)
  --scope <scope>   project | global (default: project)
  --dir <path>      Target project directory when --scope project (default: pwd)
  --repo <owner/repo> GitHub repository slug when run remotely
  -h, --help        Show this help message
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --target)
      TARGET="${2:-}"
      shift 2
      ;;
    --scope)
      SCOPE="${2:-}"
      shift 2
      ;;
    --dir)
      PROJECT_DIR="${2:-}"
      shift 2
      ;;
    --repo)
      REPO_SLUG="${2:-}"
      shift 2
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Error: Unknown option '$1'" >&2
      usage
      exit 1
      ;;
  esac
done

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SOURCE_ROOT=""
TMP_DIR=""

cleanup() {
  if [[ -n "${TMP_DIR}" && -d "${TMP_DIR}" ]]; then
    rm -rf "${TMP_DIR}"
  fi
}
trap cleanup EXIT

if [[ -f "${SCRIPT_DIR}/skills/cro-content-writer/SKILL.md" ]]; then
  SOURCE_ROOT="${SCRIPT_DIR}"
else
  TMP_DIR="$(mktemp -d)"
  ARCHIVE_URL="https://github.com/${REPO_SLUG}/archive/refs/heads/${BRANCH}.tar.gz"
  echo "Downloading cro-content-writer from ${ARCHIVE_URL}..."
  curl -fsSL "${ARCHIVE_URL}" | tar -xz -C "${TMP_DIR}"
  SOURCE_ROOT="$(find "${TMP_DIR}" -mindepth 1 -maxdepth 1 -type d | head -n 1)"
fi

if [[ -z "${SOURCE_ROOT}" || ! -f "${SOURCE_ROOT}/skills/cro-content-writer/SKILL.md" ]]; then
  echo "Error: Could not locate canonical skills/cro-content-writer/SKILL.md" >&2
  exit 1
fi

if command -v node >/dev/null 2>&1; then
  node "${SOURCE_ROOT}/bin/cli.mjs" install --target "${TARGET}" --scope "${SCOPE}" --dir "${PROJECT_DIR}"
  exit 0
fi

# Fallback pure shell copy when Node.js is not installed
copy_skill_tree() {
  local dest="$1"
  rm -rf "${dest}"
  mkdir -p "${dest}"
  cp -R "${SOURCE_ROOT}/skills/cro-content-writer/." "${dest}/"
}

install_target() {
  local t="$1"
  case "${t}" in
    claude)
      if [[ "${SCOPE}" == "global" ]]; then
        copy_skill_tree "${HOME}/.claude/skills/cro-content-writer"
        echo "Installed Claude Code skill -> ${HOME}/.claude/skills/cro-content-writer"
      else
        copy_skill_tree "${PROJECT_DIR}/.claude/skills/cro-content-writer"
        echo "Installed Claude Code skill -> ${PROJECT_DIR}/.claude/skills/cro-content-writer"
      fi
      ;;
    antigravity)
      if [[ "${SCOPE}" == "global" ]]; then
        copy_skill_tree "${HOME}/.gemini/antigravity/skills/cro-content-writer"
        echo "Installed Antigravity global skill -> ${HOME}/.gemini/antigravity/skills/cro-content-writer"
      else
        copy_skill_tree "${PROJECT_DIR}/.agent/skills/cro-content-writer"
        mkdir -p "${PROJECT_DIR}/.agent/rules" "${PROJECT_DIR}/.agent/workflows"
        cp "${SOURCE_ROOT}/.agent/rules/cro-anti-slop.md" "${PROJECT_DIR}/.agent/rules/cro-anti-slop.md"
        cp "${SOURCE_ROOT}/.agent/workflows/"*.md "${PROJECT_DIR}/.agent/workflows/"
        echo "Installed Antigravity workspace bundle -> ${PROJECT_DIR}/.agent/"
      fi
      ;;
    cursor)
      local cursor_root="${PROJECT_DIR}/.cursor"
      if [[ "${SCOPE}" == "global" ]]; then
        cursor_root="${HOME}/.cursor"
      fi
      mkdir -p "${cursor_root}/rules"
      cp "${SOURCE_ROOT}/.cursor/rules/cro-content-writer.mdc" "${cursor_root}/rules/cro-content-writer.mdc"
      copy_skill_tree "${cursor_root}/skills/cro-content-writer"
      echo "Installed Cursor rule & skill -> ${cursor_root}"
      ;;
    codex)
      if [[ "${SCOPE}" == "global" ]]; then
        copy_skill_tree "${HOME}/.codex/skills/cro-content-writer"
        echo "Installed Codex skill -> ${HOME}/.codex/skills/cro-content-writer"
      else
        copy_skill_tree "${PROJECT_DIR}/.agents/skills/cro-content-writer"
        if [[ ! -f "${PROJECT_DIR}/AGENTS.md" ]]; then
          cp "${SOURCE_ROOT}/AGENTS.md" "${PROJECT_DIR}/AGENTS.md"
        fi
        echo "Installed Codex skill -> ${PROJECT_DIR}/.agents/skills/cro-content-writer"
      fi
      ;;
    *)
      echo "Error: Unknown target '${t}'" >&2
      exit 1
      ;;
  esac
}

if [[ "${TARGET}" == "all" ]]; then
  for t in claude antigravity cursor codex; do
    install_target "${t}"
  done
else
  install_target "${TARGET}"
fi
