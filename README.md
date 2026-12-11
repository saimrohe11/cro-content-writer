## Prerequisites & Requirements

Before installing, confirm your environment meets these lightweight requirements:

| Requirement | Minimum Version | Why It Is Needed | How to Check |
| :--- | :--- | :--- | :--- |
| **Node.js** | `v18.0.0` or higher | Runs `cro-lint.mjs`, `cli.mjs`, and validators (**zero `npm install` dependencies**) | `node -v` |
| **Git** | Any recent version | Cloning the repository and pulling updates | `git --version` |
| **Supported OS** | macOS, Linux, Windows 10/11 | Works natively in Terminal, Bash, Zsh, PowerShell, and WSL | — |
| **AI Coding Agent** | At least one | Claude Code, Google Antigravity, Cursor, Windsurf, or OpenAI Codex | — |

> **Windows Users:** Do not run `install.sh` in Command Prompt or PowerShell—use the cross-platform `node bin/cli.mjs` commands below instead. Everything works identically with zero WSL required.

---

## Installation & Setup

Choose **Project Scope** (installs inside one workspace so your whole team shares the skill via Git) or **Global Scope** (installs in your user home directory so the skill is available in every project automatically).

### Option 1: Universal Interactive Installer (Recommended — macOS, Linux & Windows)

Clone the repo and run the built-in zero-dependency CLI installer:

```bash
git clone [https://github.com/saimrohe11/cro-content-writer.git](https://github.com/saimrohe11/cro-content-writer.git)
cd cro-content-writer
```

Run the installer for your specific tool:

```bash
# Install for ALL supported agents in your current project
node bin/cli.mjs install --target all --scope project

# Install for Claude Code globally (available in every repo)
node bin/cli.mjs install --target claude --scope global

# Install for Google Antigravity in the current workspace
node bin/cli.mjs install --target antigravity --scope project

# Install for Cursor in the current workspace
node bin/cli.mjs install --target cursor --scope project

# Install for OpenAI Codex / Universal AGENTS.md
node bin/cli.mjs install --target codex --scope project
```

### Option 2: One-Line Shell Installer (macOS & Linux)

```bash
curl -fsSL [https://raw.githubusercontent.com/YOUR_GITHUB_USERNAME/cro-content-writer/main/install.sh](https://raw.githubusercontent.com/YOUR_GITHUB_USERNAME/cro-content-writer/main/install.sh) | bash
```

Or run locally with flags:

```bash
chmod +x install.sh
./install.sh --target claude --scope global
```

---

## Platform-Specific Setup & Verification

After installing, verify that files landed in the exact paths your AI agent scans.

### 1. Claude Code

* **Project-level path:** `.claude/skills/cro-content-writer/`
* **Global path:** `~/.claude/skills/cro-content-writer/`
* **Plugin mode (optional):** If installing as a Claude Code plugin from the repo root, `.claude-plugin/plugin.json` registers the skill automatically.

**How to verify it loaded:**
1. Restart your Claude Code session in the target folder (`claude`).
2. Ask: *"List the available skills in this workspace."*
3. Confirm `cro-content-writer` appears with its description.

---

### 2. Google Antigravity

The installer copies three native components into your project's `.agent/` directory:

| Folder | What It Installs | Behavior |
| :--- | :--- | :--- |
| `.agent/skills/cro-content-writer/` | Canonical `SKILL.md` + 9 CRO playbooks + 4 templates | Auto-loaded on demand via progressive disclosure |
| `.agent/workflows/` | `cro-audit.md`, `cro-rewrite.md`, `cro-ab-test.md` | Unlocks `/cro-audit`, `/cro-rewrite`, and `/cro-ab-test` slash commands |
| `.agent/rules/` | `cro-anti-slop.md` | Always-on guardrail banning AI clichés and fabricated stats |

**How to verify it loaded:**
1. Open your project folder in Google Antigravity.
2. Type `/` in the agent chat box and confirm `/cro-audit`, `/cro-rewrite`, and `/cro-ab-test` appear in the autocomplete menu.
3. Run `node scripts/validate-skill.mjs` in the terminal to verify `.agent/skills/` is 100% synced with `skills/`.

---

### 3. Cursor

* **Rule path:** `.cursor/rules/cro-content-writer.mdc`
* **Reference path:** Keep `skills/cro-content-writer/` inside your project root so Cursor can read the on-demand playbooks when triggered.

**How to verify it loaded:**
1. Open **Cursor Settings → Rules**.
2. Confirm `cro-content-writer` is listed under **Project Rules**.
3. Mention `@cro-content-writer` in Composer/Chat or prompt it with any conversion copy task.

---

### 4. OpenAI Codex / Windsurf / Universal Agents

* Copy `AGENTS.md` and `skills/cro-content-writer/` into the root of your repository.
* Any agent supporting the `AGENTS.md` discovery standard automatically detects the routing instructions and loads the right playbook per channel.

---

## How to Use It (Step-by-Step)

### Step 1: Give the Agent Real Context (The 6-Input Brief)

Even the best CRO framework cannot invent your business proof. For maximum accuracy, include whatever you already have from these six inputs (the skill will state clear assumptions for anything you leave blank):

1. **Offer & Mechanism:** What are you selling and *how* does it work differently?
2. **Target Audience (ICP):** Who is buying, and what exact pain pushed them to search today?
3. **Traffic Source:** Cold Meta/Reels ad, high-intent Google Search, warm email list, or referral?
4. **Conversion Goal:** Book a demo, start a free trial, add to cart, or join a waitlist?
5. **Real Proof (VoC):** Paste raw customer reviews, G2/Trustpilot snippets, Reddit complaints, or sales call objections.
6. **Constraints:** Word count limits, ad compliance rules, brand voice, or pricing tiers.

> **Important Note on `[INSERT: ...]` Tags:** This skill strictly refuses to hallucinate fake metrics or testimonials. Whenever verifiable proof is missing from your prompt, the agent outputs bracketed placeholders like `[INSERT: verified % drop in onboarding time from Case Study X]`. **Always replace every `[INSERT: ...]` tag with real numbers before publishing.**

---

### Step 2: Run Workflows or Natural-Language Prompts

#### Using Slash Commands (Google Antigravity)
* **`/cro-audit`** — Paste a live landing page, PDP, or draft file path. Diagnoses MECLABS friction, runs `cro-lint.mjs`, outputs a scored audit report, and ranks fixes by impact.
* **`/cro-rewrite`** — Performs VoC extraction, loads only the matching channel playbook, drafts a wireframe-ready copy deck, and loops through `cro-lint.mjs` until the copy scores **85/100+**.
* **`/cro-ab-test`** — Inspects a funnel drop-off point and generates 5 PXL-prioritized A/B test hypotheses with Control vs. Variant copy and Guardrail metrics.

#### Copy-Paste Prompt Examples (Works in Claude Code, Antigravity, Cursor & Codex)

**1. Audit & Rescue an Existing Landing Page**
```text
Use the cro-content-writer skill to audit ./drafts/homepage.md for a B2B SaaS analytics tool targeting SaaS founders (Solution-Aware, traffic from LinkedIn ads). Run cro-lint.mjs on the current copy, show me the exact score breakdown, then rewrite the above-the-fold hero and pricing section until it scores 85+.
```

**2. Write a D2C E-Commerce Product Page from Customer Reviews**
```text
Use cro-content-writer to write a high-converting PDP for our magnesium sleep gummies ($38/bottle, 60-day guarantee). Here are 15 raw customer reviews and objections: [paste reviews]. Follow the e-commerce playbook and output a designer-ready wireframe deck.
```

**3. Generate Paid Ad Hooks (Meta / Instagram Reels / TikTok)**
```text
Use cro-content-writer to create a 5-awareness-stage ad hook matrix and 3 short-form video scripts for [Product]. Keep every hook under 3 seconds, avoid Meta personal-attribute policy violations, and include visual proof overlays.
```

**4. Build a Cart Abandonment Email Sequence**
```text
Use cro-content-writer to write a 3-email cart abandonment sequence for our D2C store. Main drop-off reason is unexpected shipping cost at checkout. Include subject lines under 38 characters, preview text, and plain-text vs. designed recommendations.
```

---

## Using the Deterministic Copy Linter (`cro-lint.mjs`)

You do not need an LLM to score your copy. Run the built-in zero-dependency linter directly from your terminal on any `.md` or `.txt` draft:

### Basic Commands

```bash
# Score a copy file (defaults to B2C readability targets)
node scripts/cro-lint.mjs path/to/landing-page.md

# Score B2B or technical copy with calibrated readability bands
node scripts/cro-lint.mjs path/to/saas-copy.md --audience b2b
node scripts/cro-lint.mjs path/to/devtools-docs.md --audience technical

# Pipe copy directly from clipboard / stdin
cat draft.md | node scripts/cro-lint.mjs --stdin

# Enforce a minimum quality gate in CI/CD (exits with code 1 if score < 85)
node scripts/cro-lint.mjs path/to/copy.md --min-score 85

# Output machine-readable JSON for automation or dashboards
node scripts/cro-lint.mjs path/to/copy.md --json

# Disable ANSI colors for plain log files
node scripts/cro-lint.mjs path/to/copy.md --no-color
```

### Understanding Your Score (0–100)

| Grade | Score Range | What It Means |
| :--- | :--- | :--- |
| **S** | `90 – 100` | Production-ready conversion copy—zero slop, sharp proof, low friction |
| **A** | `80 – 89` | Strong draft—minor readability or CTA tweaks left |
| **B** | `70 – 79` | Passable—tighten specificity, cut passive voice, or improve `you:we` ratio |
| **C** | `60 – 69` | Weak—noticeable corporate fluff or brand-centric phrasing |
| **F** | `0 – 59` | AI slop / high friction—do not ship; run a full rewrite pass |

### What the 7 Scoring Dimensions Check

1. **Readability & Cognitive Fluency (15 pts)** — Flesch-Kincaid grade level matched to `b2c` (5.0–8.5), `b2b` (7.0–10.5), or `technical` (8.0–12.0).
2. **AI-Slop & Cliché Purity (20 pts)** — Flags 100+ banned hype phrases (*"unleash"*, *"unlock the power"*, *"seamless"*, *"game-changer"*, *"in today's fast-paced world"*) with exact line numbers.
3. **Customer-Centricity Ratio (15 pts)** — Targets a **2:1 or higher** ratio of customer pronouns (`you/your`) to brand pronouns (`we/our`).
4. **Specificity & Proof Density (20 pts)** — Rewards hard numbers, timeframes, currencies, and `[INSERT: ...]` evidence markers while penalizing vague claims (*"fast"*, *"best"*, *"amazing"*).
5. **Active Voice & Directness (10 pts)** — Catches passive constructions and weak hedge words (*"very"*, *"basically"*, *"just"*, *"in order to"*).
6. **Scannability & Structural Rhythm (10 pts)** — Flags paragraphs over 60 words and sentences over 22 words; rewards clear headings, bullets, and sentence-length variety.
7. **CTA Friction & Action Clarity (10 pts)** — Penalizes generic high-friction CTAs (*"Submit"*, *"Click Here"*, *"Learn More"*) and rewards value-first action verbs.

---

## Customizing for Your Brand or Agency

Want to add your own brand voice rules, regional terminology, or custom banned words?

1. **Edit only the canonical source:** Make changes inside `skills/cro-content-writer/` (never edit `.agent/skills/` directly, as it is a synced mirror).
2. **Add brand-specific anti-slop rules:** Append your company's off-limits jargon to `.agent/rules/cro-anti-slop.md` and the banned dictionary inside `scripts/cro-lint.mjs`.
3. **Sync and validate:** Run these two commands after any edit to keep every agent adapter aligned and verify zero broken links or schema errors:

```bash
node scripts/sync-adapters.mjs
node scripts/validate-skill.mjs
npm test
```

---

## Troubleshooting & Common Fixes

| Issue | Likely Cause | Exact Fix |
| :--- | :--- | :--- |
| **Agent ignores the skill** | Session started before install, or folder name does not match YAML `name:` | Restart your AI IDE/CLI session and verify `name: cro-content-writer` inside `SKILL.md` matches the folder name |
| **`SyntaxError` or `node:test` not found** | Node.js is older than v18 | Check `node -v` and upgrade to Node.js `v18+` (LTS v20 or v22 recommended) |
| **`install.sh` fails on Windows** | Running a POSIX bash script in PowerShell/CMD | Run `node bin/cli.mjs install --target all --scope project` directly instead |
| **Antigravity slash commands missing** | Workflows were not copied into `.agent/workflows/` | Re-run `node bin/cli.mjs install --target antigravity --scope project` and reload the workspace |
| **Linter score stuck under 80** | High `we/our` pronoun count or generic CTA buttons | Check the exact line numbers printed by `cro-lint.mjs`, flip brand-centric sentences to customer outcomes, and replace `"Learn More"` / `"Sign Up"` with value-driven CTAs |
| **Validator fails on sync parity** | Edited `skills/` without syncing `.agent/skills/` | Run `node scripts/sync-adapters.mjs` and re-run `node scripts/validate-skill.mjs` |

---

## Updating & Uninstalling

### Update to the Latest Version
```bash
cd cro-content-writer
git pull origin main
node scripts/sync-adapters.mjs
node bin/cli.mjs install --target all --scope project
```

### Uninstall Cleanly
Remove only the folder corresponding to your agent:
* **Claude Code (Global):** `rm -rf ~/.claude/skills/cro-content-writer`
* **Claude Code (Project):** `rm -rf .claude/skills/cro-content-writer`
* **Google Antigravity:** `rm -rf .agent/skills/cro-content-writer .agent/workflows/cro-*.md .agent/rules/cro-anti-slop.md`
* **Cursor:** `rm -f .cursor/rules/cro-content-writer.mdc`

---

## Support This Project

This repository is completely free, open-source (MIT), and built with zero runtime dependencies. If `cro-content-writer` saved you hours of editing, improved your landing page conversion rate, or helped you ship better client campaigns:

1. **Star this repository** on GitHub so other founders, marketers, and developers can find it.
2. **Share a Before/After teardown** via Pull Request in `examples/`.
3. **Fuel future research playbooks and updates:**

<div align="center">
  <br /><br />
  <sub>Every coffee directly supports new CRO playbooks, linter benchmarks, and multi-agent adapters.</sub>
</div>
## Support This Open-Source Suite

If **`growth-diff-engine`** (alongside `competitor-xray` and `cro-content-writer`) helps your team ship faster conversion upgrades, consider supporting ongoing open-source tooling:

<a href="https://buymeacoffee.com/saimrohe20w">
  <img src="https://img.shields.io/badge/Buy_Me_a_Coffee-Support_Open_Source-DC2626?style=for-the-badge&logo=buy-me-a-coffee&logoColor=white" alt="Buy Me a Coffee" />
</a>

---

<div align="center">
Built under the <a href="LICENSE">MIT License</a> by <a href="https://github.com/saimrohe11">saimrohe11</a> · Pillar 3 of the 3-Repo AI Growth Suite (<a href="https://github.com/saimrohe11/cro-content-writer">cro-content-writer</a> + <a href="https://github.com/saimrohe11/competitor-xray">competitor-xray</a> + <strong>growth-diff-engine</strong>)
</div>
