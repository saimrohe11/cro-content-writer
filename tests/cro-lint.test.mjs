import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyzeCopy, countSyllables, BANNED_SLOP_ENTRIES } from '../scripts/cro-lint.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const LINT_SCRIPT = path.join(REPO_ROOT, 'scripts', 'cro-lint.mjs');

describe('countSyllables()', () => {
  it('accurately counts common English words', () => {
    assert.equal(countSyllables('cat'), 1);
    assert.equal(countSyllables('simple'), 2);
    assert.equal(countSyllables('analytics'), 4);
    assert.equal(countSyllables('conversion'), 3);
    assert.equal(countSyllables('123'), 0);
  });
});

describe('analyzeCopy() — 7 CRO Metrics', () => {
  it('contains at least 100 curated banned AI-slop entries', () => {
    assert.ok(BANNED_SLOP_ENTRIES.length >= 100, `Expected >= 100 slop patterns, got ${BANNED_SLOP_ENTRIES.length}`);
  });

  it('flags banned AI slop with line numbers and avoids overlapping span double-counting', () => {
    const draft = [
      'Unlock the power of your brand today.',
      'Experience seamless integration in today\'s fast-paced world.',
    ].join('\n');

    const res = analyzeCopy(draft, { audience: 'b2b' });
    assert.equal(res.slopHits.length, 3);
    assert.equal(res.slopHits[0].line, 1);
    assert.equal(res.slopHits[0].phrase.toLowerCase(), 'unlock the power');
    assert.equal(res.metrics.aiSlopPurity.score, 11);
  });

  it('penalizes dense high-grade academic copy for B2C while accepting simple Grade 6-7 copy', () => {
    const denseB2c = 'Notwithstanding multidimensional algorithmic methodologies, organizations necessitate transformational infrastructure monetization strategies continuously across operationalized frameworks.';
    const clearB2c = 'Cold winter wind cracks sensitive skin fast. Our daily 10% colloidal oat treatment calms visible cheek redness within 3 days with zero stinging. Every order ships free today with a 60-day refund.';

    const denseRes = analyzeCopy(denseB2c, { audience: 'b2c' });
    const clearRes = analyzeCopy(clearB2c, { audience: 'b2c' });

    assert.ok(denseRes.stats.fkGrade > 12);
    assert.ok(denseRes.metrics.readability.score < 8);
    assert.ok(clearRes.stats.fkGrade >= 5.0 && clearRes.stats.fkGrade <= 8.5, `Expected Grade 5.0-8.5, got ${clearRes.stats.fkGrade}`);
    assert.equal(clearRes.metrics.readability.score, 15);
  });

  it('computes customer-to-brand pronoun ratio excluding blockquotes and first-person CTAs', () => {
    const copy = [
      'You cut billing errors in 10 minutes. Track your invoices and protect your cash flow.',
      '> "We cut our month-end close by 4 days and we love the Slack alerts." — Verified CFO',
      '[PRIMARY CTA]: Start My 14-Day Free Workspace ->',
      '[CLICK TRIGGER]: No credit card required',
    ].join('\n');

    const res = analyzeCopy(copy, { audience: 'b2b' });
    assert.equal(res.stats.customerPronouns, 3);
    assert.equal(res.stats.brandPronouns, 0);
    assert.equal(res.metrics.customerCentricity.score, 15);
  });

  it('rewards concrete numbers and [INSERT:] placeholders while penalizing stacked vague modifiers', () => {
    const concrete = 'Cut CI build minutes by 42% in 14 days for $49/mo. Verified by [INSERT: Case Study X] with SOC 2 Type II controls.';
    const vague = 'This amazing, fast, easy, best, incredible, wonderful, powerful solution makes everything simple and quick.';

    const concreteRes = analyzeCopy(concrete, { audience: 'b2b' });
    const vagueRes = analyzeCopy(vague, { audience: 'b2b' });

    assert.ok(concreteRes.metrics.specificityProof.score >= 16);
    assert.ok(vagueRes.metrics.specificityProof.score <= 4);
  });

  it('flags passive voice and weak hedges while ignoring predicate status adjectives', () => {
    const passiveCopy = 'Reports are generated daily and invoices were sent automatically. It is really very basically helpful in order to save time.';
    const activeCopy = 'Your team exports clean tax reports in 30 seconds. Security is certified under SOC 2 Type II.';

    const passiveRes = analyzeCopy(passiveCopy, { audience: 'b2b' });
    const activeRes = analyzeCopy(activeCopy, { audience: 'b2b' });

    assert.ok(passiveRes.stats.passiveConstructions >= 2);
    assert.ok(passiveRes.stats.hedgeWords >= 4);
    assert.ok(passiveRes.metrics.activeVoice.score <= 4);
    assert.equal(activeRes.stats.passiveConstructions, 0);
    assert.equal(activeRes.metrics.activeVoice.score, 10);
  });

  it('penalizes paragraph walls exceeding 60 words', () => {
    const wall = Array(75).fill('word').join(' ') + '.';
    const res = analyzeCopy(wall, { audience: 'b2b' });
    assert.equal(res.stats.longParagraphs, 1);
    assert.ok(res.metrics.scannability.score < 10);
  });

  it('flags generic CTAs and rewards value-first CTAs paired with click-trigger reassurance', () => {
    const badCta = 'Check your invoice status in 2 minutes.\nCTA: Submit\nCTA: Learn More';
    const goodCta = 'Check your invoice status in 2 minutes.\n[PRIMARY CTA]: Start My 14-Day Free Audit ->\n[CLICK TRIGGER]: Takes 60 seconds • No credit card required';

    const badRes = analyzeCopy(badCta, { audience: 'b2b' });
    const goodRes = analyzeCopy(goodCta, { audience: 'b2b' });

    assert.equal(badRes.metrics.ctaClarity.score, 0);
    assert.equal(badRes.stats.genericCtaCount, 2);
    assert.equal(goodRes.metrics.ctaClarity.score, 10);
    assert.equal(goodRes.stats.genericCtaCount, 0);
  });
});

describe('cro-lint.mjs CLI integration', () => {
  it('supports --stdin --json and enforces --min-score exit codes', () => {
    const badInput = 'Unlock our seamless cutting-edge solution today.\nCTA: Submit';
    const failRun = spawnSync(process.execPath, [LINT_SCRIPT, '--stdin', '--json', '--min-score', '80'], {
      input: badInput,
      encoding: 'utf8',
    });
    assert.equal(failRun.status, 1);
    const parsedBad = JSON.parse(failRun.stdout);
    assert.ok(parsedBad.score < 80);

    const goodInput = [
      '[H1]: Cut Cloud Egress Costs by 34% in 14 Days.',
      '[SUBHEAD]: Connect read-only AWS billing logs in 4 minutes with zero IAM write access.',
      '[PRIMARY CTA]: Run My Free Read-Only Audit ->',
      '[CLICK TRIGGER]: Takes 4 minutes • Zero credit card • SOC 2 Type II certified',
    ].join('\n');

    const passRun = spawnSync(process.execPath, [LINT_SCRIPT, '--stdin', '--audience', 'technical', '--json', '--min-score', '80'], {
      input: goodInput,
      encoding: 'utf8',
    });
    assert.equal(passRun.status, 0);
    const parsedGood = JSON.parse(passRun.stdout);
    assert.ok(parsedGood.score >= 80, `Expected score >= 80, got ${parsedGood.score}`);
  });
});
