#!/usr/bin/env node
/**
 * cro-lint.mjs — Deterministic CRO Copy Analyzer & 0-100 Quality Scorer
 * Zero external dependencies (Node.js >= 18 built-in ESM modules only).
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';

export const AUDIENCE_PROFILES = {
  b2c: { label: 'B2C Consumer', minGrade: 5.0, maxGrade: 8.5 },
  b2b: { label: 'B2B / SaaS', minGrade: 7.0, maxGrade: 10.5 },
  technical: { label: 'Technical / DevTools', minGrade: 8.0, maxGrade: 12.0 },
};

/**
 * Curated dictionary of 105+ banned AI-slop & corporate cliché words/phrases
 * paired with concrete replacement advice.
 */
export const BANNED_SLOP_ENTRIES = [
  { pattern: /\bunlock(?:s|ed|ing)?\s+the\s+power\b/gi, label: 'unlock the power', advice: 'Replace with the exact measurable capability or outcome.' },
  { pattern: /\bunlock(?:s|ed|ing)?\b/gi, label: 'unlock', advice: 'State the specific asset, workflow, or savings gained.' },
  { pattern: /\bunleash(?:es|ed|ing)?\b/gi, label: 'unleash', advice: 'Use a concrete action verb describing what the customer does.' },
  { pattern: /\belevate(?:s|d|ing)?\b/gi, label: 'elevate', advice: 'Specify what metric rises and by how much.' },
  { pattern: /\bsupercharge(?:s|d|ing)?\b/gi, label: 'supercharge', advice: 'State the exact speed multiplier or latency reduction.' },
  { pattern: /\bturbocharge(?:s|d|ing)?\b/gi, label: 'turbocharge', advice: 'Replace hype with quantified time or throughput saved.' },
  { pattern: /\brevolutionize(?:s|d|ing)?\b/gi, label: 'revolutionize', advice: 'Show how the mechanism differs from the old manual workflow.' },
  { pattern: /\brevolutionary\b/gi, label: 'revolutionary', advice: 'Name the concrete mechanism instead of claiming revolution.' },
  { pattern: /\bseamless(?:ly)?\b/gi, label: 'seamless(ly)', advice: 'Specify exact integration steps (e.g., "2 OAuth clicks, zero SQL").' },
  { pattern: /\bgame[- ]chang(?:er|ing)\b/gi, label: 'game-changer', advice: 'Replace with the concrete before/after business impact.' },
  { pattern: /\bdelve(?:s|d|ing)?\b/gi, label: 'delve', advice: 'Use direct verbs like "inspect", "audit", or "read".' },
  { pattern: /\btapestry\b/gi, label: 'tapestry', advice: 'Remove poetic AI filler; describe the real system or workflow.' },
  { pattern: /\bin today'?s fast[- ]paced (?:world|landscape|market|era)\b/gi, label: "in today's fast-paced world", advice: 'Delete throat-clearing opener; open directly on buyer pain.' },
  { pattern: /\bin today'?s digital (?:world|landscape|era|age)\b/gi, label: "in today's digital landscape", advice: 'Delete throat-clearing opener; open with the trigger event.' },
  { pattern: /\bever[- ]evolving (?:landscape|world|market)\b/gi, label: 'ever-evolving landscape', advice: 'Name the concrete market shift affecting the ICP right now.' },
  { pattern: /\bcutting[- ]edge\b/gi, label: 'cutting-edge', advice: 'Name the actual technology, protocol, or standard used.' },
  { pattern: /\bbleeding[- ]edge\b/gi, label: 'bleeding-edge', advice: 'Cite specific benchmarks or architectural advantages.' },
  { pattern: /\bnext[- ]level\b/gi, label: 'next-level', advice: 'Quantify the exact upgrade over the current alternative.' },
  { pattern: /\btake .*? to the next level\b/gi, label: 'take X to the next level', advice: 'State the exact next business milestone achieved.' },
  { pattern: /\bsynerg(?:y|ies|ize|istic)\b/gi, label: 'synergy', advice: 'Describe how two tools or teams share data directly.' },
  { pattern: /\bleverage(?:s|d|ing)?\b/gi, label: 'leverage', advice: 'Use "use", "connect", or "apply" for higher cognitive fluency.' },
  { pattern: /\bholistic(?:ally)?\b/gi, label: 'holistic', advice: 'List the exact channels or steps covered instead.' },
  { pattern: /\brobust (?:solution|platform|suite|system|engine)\b/gi, label: 'robust solution', advice: 'Cite uptime SLA, throughput limits, or edge cases handled.' },
  { pattern: /\brealm\b/gi, label: 'realm', advice: 'Name the concrete category or industry directly.' },
  { pattern: /\bembark(?:s|ed|ing)?\b/gi, label: 'embark', advice: 'Use "start" or "launch" with a concrete timeframe.' },
  { pattern: /\btestament\b/gi, label: 'testament', advice: 'Present the verified customer metric directly.' },
  { pattern: /\bparadigm shift\b/gi, label: 'paradigm shift', advice: 'Contrast "Old Way vs. New Way" concretely.' },
  { pattern: /\bharness(?:es|ed|ing)?\b/gi, label: 'harness', advice: 'Use "run", "sync", or "capture" with specific inputs.' },
  { pattern: /\bempower(?:s|ed|ing)?\b/gi, label: 'empower', advice: 'State what action the user can perform themselves now.' },
  { pattern: /\bbest[- ]in[- ]class\b/gi, label: 'best-in-class', advice: 'Replace self-praise with an independent rating or benchmark.' },
  { pattern: /\bworld[- ]class\b/gi, label: 'world-class', advice: 'Cite verifiable SLA, response time, or customer review score.' },
  { pattern: /\bstate[- ]of[- ]the[- ]art\b/gi, label: 'state-of-the-art', advice: 'State the exact technical spec or benchmark.' },
  { pattern: /\bfrictionless\b/gi, label: 'frictionless', advice: 'Quantify exact steps or seconds required to complete.' },
  { pattern: /\bstreamline(?:s|d|ing)?\b/gi, label: 'streamline', advice: 'Specify how many steps, tools, or hours are removed.' },
  { pattern: /\breimagine(?:s|d|ing)?\b/gi, label: 'reimagine', advice: 'Show the literal workflow change before vs. after.' },
  { pattern: /\bredefine(?:s|d|ing)?\b/gi, label: 'redefine', advice: 'State the concrete category differentiator.' },
  { pattern: /\bdisrupt(?:s|ed|ing|ive)?\b/gi, label: 'disrupt(ive)', advice: 'Explain what legacy cost or delay your mechanism eliminates.' },
  { pattern: /\bmission[- ]critical\b/gi, label: 'mission-critical', advice: 'Name the exact failure cost if the system goes down.' },
  { pattern: /\bend[- ]to[- ]end (?:solution|platform|visibility)\b/gi, label: 'end-to-end solution', advice: 'Name the exact start point and end artifact produced.' },
  { pattern: /\bturnkey (?:solution|system|platform)\b/gi, label: 'turnkey solution', advice: 'State exact setup minutes and included onboarding steps.' },
  { pattern: /\bactionable insights?\b/gi, label: 'actionable insights', advice: 'Name the exact alert, report, or decision triggered.' },
  { pattern: /\bdata[- ]driven (?:insights|decisions|growth|approach)\b/gi, label: 'data-driven insights', advice: 'Cite the exact metric or attribution feed displayed.' },
  { pattern: /\bsingle pane of glass\b/gi, label: 'single pane of glass', advice: 'List the exact 3–4 tools consolidated into one view.' },
  { pattern: /\bfuture[- ]proof(?:ed|ing)?\b/gi, label: 'future-proof', advice: 'Cite backward compatibility, API versioning, or open export.' },
  { pattern: /\bskyrocket(?:s|ed|ing)?\b/gi, label: 'skyrocket', advice: 'Insert a verified conversion lift % or state [INSERT: metric].' },
  { pattern: /\bmaximize (?:your )?(?:potential|efficiency|roi|productivity)\b/gi, label: 'maximize efficiency/potential', advice: 'Quantify hours saved or revenue recovered.' },
  { pattern: /\bdigital transformation\b/gi, label: 'digital transformation', advice: 'Name the legacy paper/spreadsheet process being replaced.' },
  { pattern: /\bthought leadership\b/gi, label: 'thought leadership', advice: 'Describe the specific research or tactical playbook.' },
  { pattern: /\bvalue[- ]add(?:ed)?\b/gi, label: 'value-add', advice: 'State the tangible bonus item and dollar value.' },
  { pattern: /\blow[- ]hanging fruit\b/gi, label: 'low-hanging fruit', advice: 'Name the quickest high-leverage fix by name.' },
  { pattern: /\bat the end of the day\b/gi, label: 'at the end of the day', advice: 'Delete filler idiom; state the bottom-line outcome.' },
  { pattern: /\bnavigating the complexities\b/gi, label: 'navigating the complexities', advice: 'Name the exact compliance, tax, or engineering hurdle.' },
  { pattern: /\bdynamic ecosystem\b/gi, label: 'dynamic ecosystem', advice: 'Name the actual platforms or partners connected.' },
  { pattern: /\bcomprehensive suite\b/gi, label: 'comprehensive suite', advice: 'List the 3 core tools included and why they belong together.' },
  { pattern: /\ball[- ]in[- ]one (?:solution|platform|tool)\b/gi, label: 'all-in-one solution', advice: 'Name which specific disconnected tools the buyer can cancel.' },
  { pattern: /\bunparalleled\b/gi, label: 'unparalleled', advice: 'Cite one concrete side-by-side differentiator.' },
  { pattern: /\bunmatched\b/gi, label: 'unmatched', advice: 'Prove the gap with a named competitor comparison.' },
  { pattern: /\bsecond to none\b/gi, label: 'second to none', advice: 'Replace hollow boast with verified G2/SLA numbers.' },
  { pattern: /\bcrafted with care\b/gi, label: 'crafted with care', advice: 'Cite exact materials, stitch density, or QA checks.' },
  { pattern: /\btailored to your (?:unique )?needs\b/gi, label: 'tailored to your needs', advice: 'Describe how configuration adapts to the user workflow.' },
  { pattern: /\bmade easy\b/gi, label: 'made easy', advice: 'Show the 3 concrete steps and exact setup duration.' },
  { pattern: /\beffortless(?:ly)?\b/gi, label: 'effortless(ly)', advice: 'Specify what manual task disappears and minutes saved.' },
  { pattern: /\blook no further\b/gi, label: 'look no further', advice: 'Delete cliché; present your core differentiation.' },
  { pattern: /\bbridge the gap\b/gi, label: 'bridge the gap', advice: 'Describe the exact handoff or sync between two steps.' },
  { pattern: /\bmove the needle\b/gi, label: 'move the needle', advice: 'Name the exact primary KPI impacted.' },
  { pattern: /\bboasts?\b/gi, label: 'boast(s)', advice: 'Use "includes" or state the verifiable spec directly.' },
  { pattern: /\bplethora\b/gi, label: 'plethora', advice: 'State the exact count (e.g., "42 integrations").' },
  { pattern: /\bmyriad\b/gi, label: 'myriad', advice: 'Replace vague literary filler with a specific number or list.' },
  { pattern: /\bbeacon\b/gi, label: 'beacon', advice: 'Remove AI metaphor; state the concrete industry role.' },
  { pattern: /\bcornerstone\b/gi, label: 'cornerstone', advice: 'Explain literally why downstream workflows depend on it.' },
  { pattern: /\bgold standard\b/gi, label: 'gold standard', advice: 'Name the actual industry certification (e.g., SOC 2 Type II).' },
  { pattern: /\bsilver bullet\b/gi, label: 'silver bullet', advice: 'State realistic boundaries and prerequisites honestly.' },
  { pattern: /\bsecret sauce\b/gi, label: 'secret sauce', advice: 'Explain the actual mechanism transparently.' },
  { pattern: /\bscale your business\b/gi, label: 'scale your business', advice: 'Specify exact revenue, order volume, or team capacity unlocked -> gained.' },
  { pattern: /\bgrow your business\b/gi, label: 'grow your business', advice: 'Name the specific pipeline, conversion, or retention lift.' },
  { pattern: /\bsave time and money\b/gi, label: 'save time and money', advice: 'Replace cliché with hours saved/week and $/mo reduced.' },
  { pattern: /\binnovative (?:solution|platform|approach|technology)\b/gi, label: 'innovative solution', advice: 'Explain *what* works differently from incumbents.' },
  { pattern: /\bgroundbreaking\b/gi, label: 'groundbreaking', advice: 'Cite specific patent, benchmark, or unique mechanism.' },
  { pattern: /\btrailblazing\b/gi, label: 'trailblazing', advice: 'Replace puffery with verifiable milestone or proof.' },
  { pattern: /\bhyper[- ]personalized\b/gi, label: 'hyper-personalized', advice: 'Show which user variables customize the output.' },
  { pattern: /\bbespoke (?:solution|experience|strategy)\b/gi, label: 'bespoke solution', advice: 'Describe the exact custom deliverable and timeline.' },
  { pattern: /\bcurated experience\b/gi, label: 'curated experience', advice: 'State what the buyer receives and how it was selected.' },
  { pattern: /\bunprecedented\b/gi, label: 'unprecedented', advice: 'Present concrete historical or benchmark comparisons.' },
  { pattern: /\btransformative\b/gi, label: 'transformative', advice: 'Show measurable before vs. after state.' },
  { pattern: /\bpivotal\b/gi, label: 'pivotal', advice: 'Explain the causal impact on revenue or risk.' },
  { pattern: /\bparamount\b/gi, label: 'paramount', advice: 'Use plain English ("critical" or state the risk of failure).' },
  { pattern: /\bindispensable\b/gi, label: 'indispensable', advice: 'Show retention data or why teams keep using it daily.' },
  { pattern: /\bspearhead(?:s|ed|ing)?\b/gi, label: 'spearhead', advice: 'Use plain active verb ("lead", "own", "run").' },
  { pattern: /\borchestrate(?:s|d|ing)?\b/gi, label: 'orchestrate', advice: 'Use buyer lexicon ("sync", "trigger", "route").' },
  { pattern: /\bpropel(?:s|led|ling)?\b/gi, label: 'propel', advice: 'Replace metaphor with specific downstream outcome.' },
  { pattern: /\bcatapult(?:s|ed|ing)?\b/gi, label: 'catapult', advice: 'Replace hyperbole with measured lift timeframe.' },
  { pattern: /\bignite(?:s|d|ing)?\b/gi, label: 'ignite', advice: 'Use concrete verb describing the user action.' },
  { pattern: /\bfoster(?:s|ed|ing)?\b/gi, label: 'foster', advice: 'Use plain direct verbs ("build", "increase", "encourage").' },
  { pattern: /\bcultivate(?:s|d|ing)?\b/gi, label: 'cultivate', advice: 'Use concrete verb showing measurable result.' },
  { pattern: /\bbolster(?:s|ed|ing)?\b/gi, label: 'bolster', advice: 'State exact metric improved.' },
  { pattern: /\baugment(?:s|ed|ing)?\b/gi, label: 'augment', advice: 'Specify how the workflow improves in plain words.' },
  { pattern: /\boptimize your workflow\b/gi, label: 'optimize your workflow', advice: 'Name the exact bottleneck removed (e.g., manual QA).' },
  { pattern: /\bboost productivity\b/gi, label: 'boost productivity', advice: 'Quantify tasks completed or engineering hours reclaimed.' },
  { pattern: /\bdrive growth\b/gi, label: 'drive growth', advice: 'Name the metric: demo rate, LTV, or paid checkout conversion.' },
  { pattern: /\bachieve your goals\b/gi, label: 'achieve your goals', advice: 'Name the buyer’s exact goal in VoC language.' },
  { pattern: /\bstand out from the crowd\b/gi, label: 'stand out from the crowd', advice: 'Name the specific competitive advantage.' },
  { pattern: /\bin a world where\b/gi, label: 'in a world where', advice: 'Cut movie-trailer opener; start on specific ICP friction.' },
  { pattern: /\bwhether you(?:'re| are) a .*? or\b/gi, label: "whether you're a X or Y", advice: 'Pick 1 sharp target reader (Rule of One) instead of hedging.' },
  { pattern: /\bdelight(?:s|ed|ing|ful)?\s+(?:your\s+)?customers\b/gi, label: 'delight customers', advice: 'Cite measurable NPS, repeat order %, or CSAT improvement.' },
  { pattern: /\bnext[- ]gen(?:eration)?\b/gi, label: 'next-gen(eration)', advice: 'Explain the architectural difference from legacy tools.' },
  { pattern: /\bseamlessly integrate(?:s|d|ing)?\b/gi, label: 'seamlessly integrates', advice: 'State exact setup steps, auth protocol, and sync latency.' },
];

const VAGUE_INTENSIFIERS = [
  'fast', 'faster', 'fastest', 'easy', 'easier', 'easiest', 'best', 'amazing',
  'incredible', 'awesome', 'fantastic', 'wonderful', 'affordable', 'cheap',
  'powerful', 'simple', 'quick', 'modern', 'smart', 'smarter', 'premier',
  'superior', 'ultimate', 'great',
];

const PASSIVE_PARTICIPLE_EXCEPTIONS = new Set([
  'interested', 'tired', 'excited', 'satisfied', 'located', 'required',
  'included', 'verified', 'certified', 'ready', 'designed', 'built',
  'focused', 'based', 'used', 'automated', 'dedicated', 'encrypted',
  'trusted', 'backed', 'capped', 'paired', 'guaranteed', 'unlimited',
  'connected', 'synced', 'pre-filled', 'matched', 'tested', 'approved',
]);

const HEDGE_PATTERNS = [
  /\bvery\b/gi,
  /\breally\b/gi,
  /\bjust\b/gi,
  /\bmaybe\b/gi,
  /\bperhaps\b/gi,
  /\bactually\b/gi,
  /\bbasically\b/gi,
  /\bliterally\b/gi,
  /\bsimply\b/gi,
  /\bkind of\b/gi,
  /\bsort of\b/gi,
  /\bin order to\b/gi,
  /\bquite\b/gi,
  /\bsomewhat\b/gi,
  /\bpretty much\b/gi,
];

const GENERIC_CTA_REGEX = /^(?:submit|click here|learn more|sign up|buy now|register|download|order now|get started|send|continue|go|read more|see more)\b[.!?\s->]*$/i;

const REASSURANCE_KEYWORDS = [
  /no credit card/i,
  /cancel (?:anytime|in \d+)/i,
  /money[- ]back/i,
  /guarantee/i,
  /free (?:trial|shipping|return|exchange|audit|sandbox)/i,
  /takes \d+/i,
  /under \d+ (?:sec|min)/i,
  /read[- ]only/i,
  /zero (?:spam|risk|lock-in|contract|sql|obligation)/i,
  /no spam/i,
  /refund/i,
  /warranty/i,
  /instant/i,
  /soc 2/i,
];

/**
 * Count syllables in an English word deterministically.
 */
export function countSyllables(rawWord) {
  const word = rawWord.toLowerCase().replace(/[^a-z]/g, '');
  if (!word) return 0;
  if (word.length <= 3) return 1;

  let normalized = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
  normalized = normalized.replace(/^y/, '');
  const matches = normalized.match(/[aeiouy]{1,2}/g);
  const count = matches ? matches.length : 1;
  return Math.max(1, count);
}

/**
 * Strip markdown formatting and structural section tags while preserving prose boundaries.
 */
function prepareTextForAnalysis(rawText) {
  const lines = rawText.replace(/\r\n/g, '\n').split('\n');
  const cleanedLines = [];

  for (const line of lines) {
    let text = line.trim();
    if (!text) {
      cleanedLines.push('');
      continue;
    }
    // Skip horizontal rules and markdown table separator lines
    if (/^[-*_]{3,}$/.test(text) || /^\|(?:\s*:?-+:?\s*\|)+$/.test(text)) {
      cleanedLines.push('');
      continue;
    }
    // Remove structural wireframe tags like [SECTION: ...], [H1]:, [EYEBROW]:, [PRIMARY CTA]:
    // Keep [INSERT: ...] intact for specificity credit
    text = text.replace(/\[(?!INSERT:)([A-Z0-9 _/:-]{2,35})\]:?\s*/g, '');
    // Convert markdown links [label](url) -> label
    text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
    // Remove markdown heading hashes, list bullets, bold/italic markers, blockquote '>'
    text = text.replace(/^#{1,6}\s+/, '');
    text = text.replace(/^>\s?/, '');
    text = text.replace(/^[-*+]\s+/, '');
    text = text.replace(/^\d+\.\s+/, '');
    text = text.replace(/[*_`~]/g, '');
    text = text.trim();

    if (text && !/[.!?]$/.test(text)) {
      text += '.';
    }
    cleanedLines.push(text);
  }

  return cleanedLines.join('\n');
}

function tokenizeWords(text) {
  const matches = text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g);
  return matches || [];
}

function splitSentences(preparedText) {
  const blocks = preparedText.split(/\n+/).map((b) => b.trim()).filter(Boolean);
  const sentences = [];
  for (const block of blocks) {
    const parts = block
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => tokenizeWords(s).length > 0);
    sentences.push(...parts);
  }
  return sentences;
}

function extractProseParagraphs(rawText) {
  const lines = rawText.replace(/\r\n/g, '\n').split('\n');
  const paragraphs = [];
  let buffer = [];

  const flush = () => {
    if (buffer.length > 0) {
      const joined = buffer.join(' ').trim();
      if (joined) paragraphs.push(joined);
      buffer = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || /^#{1,6}\s/.test(line) || /^[-*+]\s/.test(line) || /^\d+\.\s/.test(line) || /^\|/.test(line) || /^[-*_]{3,}$/.test(line) || /^\[(?!INSERT:)[A-Z0-9 _/:-]{2,35}\]/.test(line)) {
      flush();
      continue;
    }
    buffer.push(line);
  }
  flush();
  return paragraphs;
}

/**
 * Strip quoted testimonials and first-person CTA labels before pronoun counting.
 */
function stripTestimonialsAndCtasForPronouns(rawText) {
  const lines = rawText.replace(/\r\n/g, '\n').split('\n');
  const filtered = [];
  for (const line of lines) {
    const trimmed = line.trim();
    // Skip blockquotes (likely customer testimonials)
    if (/^>/.test(trimmed)) continue;
    // Skip explicit CTA lines so "Get My Free Trial" doesn't skew brand pronoun counts
    if (/^[-*]?\s*\*\*\[?(?:PRIMARY |SECONDARY )?CTA\b/i.test(trimmed) || /^\[(?:PRIMARY |SECONDARY )?CTA[^\]]*\]/i.test(trimmed) || /^CTA\s*:/i.test(trimmed)) {
      continue;
    }
    // Strip quoted customer testimonials inline ("...") if >= 6 words long
    const withoutLongQuotes = trimmed.replace(/"([^"]{25,})"/g, ' ');
    filtered.push(withoutLongQuotes);
  }
  return filtered.join('\n');
}

function extractCtaCandidates(rawText) {
  const lines = rawText.replace(/\r\n/g, '\n').split('\n');
  const candidates = [];

  lines.forEach((line, idx) => {
    const lineNum = idx + 1;
    const trimmed = line.trim();

    // Pattern 1: [PRIMARY CTA]: Label  OR  - **[PRIMARY CTA]:** Label
    const taggedMatch = trimmed.match(/\[(?:PRIMARY |SECONDARY )?CTA[^\]]*\]:?\s*\**([^*\n]+?)\**\s*$/i);
    if (taggedMatch) {
      candidates.push({ line: lineNum, label: taggedMatch[1].replace(/^`|`$/g, '').trim() });
      return;
    }

    // Pattern 2: [CTA: Label]
    const inlineBracket = trimmed.match(/\[CTA:\s*([^\]]+)\]/i);
    if (inlineBracket) {
      candidates.push({ line: lineNum, label: inlineBracket[1].trim() });
      return;
    }

    // Pattern 3: CTA: Label
    const plainPrefix = trimmed.match(/^(?:[-*]\s*)?(?:\*\*)?CTA(?:\s*Button)?(?:\*\*)?:\s*(.+)$/i);
    if (plainPrefix) {
      candidates.push({ line: lineNum, label: plainPrefix[1].replace(/[*`]/g, '').trim() });
      return;
    }

    // Pattern 4: Standalone button line like **[Get Started ->]** or [Button: Submit]
    const buttonTag = trimmed.match(/\[Button:\s*([^\]]+)\]/i);
    if (buttonTag) {
      candidates.push({ line: lineNum, label: buttonTag[1].trim() });
    }
  });

  return candidates;
}

function computeGradeLetter(score) {
  if (score >= 90) return 'S';
  if (score >= 80) return 'A';
  if (score >= 70) return 'B';
  if (score >= 60) return 'C';
  return 'F';
}

/**
 * Analyze raw conversion copy across 7 weighted empirical CRO metrics (0-100).
 */
export function analyzeCopy(rawText, options = {}) {
  const audienceKey = AUDIENCE_PROFILES[options.audience] ? options.audience : 'b2b';
  const profile = AUDIENCE_PROFILES[audienceKey];
  const text = typeof rawText === 'string' ? rawText : '';
  const lines = text.replace(/\r\n/g, '\n').split('\n');

  const prepared = prepareTextForAnalysis(text);
  const words = tokenizeWords(prepared);
  const wordCount = words.length;
  const sentences = splitSentences(prepared);
  const sentenceCount = Math.max(1, sentences.length);
  const totalSyllables = words.reduce((sum, w) => sum + countSyllables(w), 0);

  const findings = [];

  // 1. Readability & Cognitive Fluency (15 pts)
  let fkGrade = 0;
  let fleschEase = 0;
  let readabilityScore = 0;
  if (wordCount > 0) {
    const avgWordsPerSentence = wordCount / sentenceCount;
    const avgSyllablesPerWord = totalSyllables / wordCount;
    fkGrade = Number((0.39 * avgWordsPerSentence + 11.8 * avgSyllablesPerWord - 15.59).toFixed(1));
    fleschEase = Number((206.835 - 1.015 * avgWordsPerSentence - 84.6 * avgSyllablesPerWord).toFixed(1));

    if (fkGrade >= profile.minGrade && fkGrade <= profile.maxGrade) {
      readabilityScore = 15;
    } else if (fkGrade < profile.minGrade) {
      const gap = profile.minGrade - fkGrade;
      // Being slightly simpler is low-risk in CRO unless overly choppy (< Grade 3)
      readabilityScore = fkGrade < 3.0 ? Math.max(8, 15 - (3.0 - fkGrade) * 2) : Math.max(12, 15 - gap * 0.8);
    } else {
      const excess = fkGrade - profile.maxGrade;
      readabilityScore = Math.max(0, 15 - excess * 2.5);
    }
    readabilityScore = Number(readabilityScore.toFixed(1));

    if (fkGrade > profile.maxGrade) {
      findings.push({
        metric: 'readability',
        severity: 'high',
        line: null,
        message: `Flesch-Kincaid Grade ${fkGrade} exceeds ${profile.label} ceiling (${profile.maxGrade}). Shorten sentences and swap multi-syllable jargon.`,
      });
    }
  }

  // 2. AI-Slop & Cliche Purity (20 pts) — longest-match non-overlapping per line
  const slopHits = [];
  lines.forEach((lineText, idx) => {
    const lineCandidates = [];
    for (const entry of BANNED_SLOP_ENTRIES) {
      const regex = new RegExp(entry.pattern.source, 'gi');
      let match;
      while ((match = regex.exec(lineText)) !== null) {
        lineCandidates.push({
          line: idx + 1,
          start: match.index,
          end: match.index + match[0].length,
          phrase: match[0],
          label: entry.label,
          advice: entry.advice,
        });
      }
    }
    // Sort longer matches first so "unlock the power" takes precedence over "unlock"
    lineCandidates.sort((a, b) => (b.end - b.start) - (a.end - a.start) || a.start - b.start);
    const occupied = [];
    for (const cand of lineCandidates) {
      const overlaps = occupied.some((span) => cand.start < span.end && cand.end > span.start);
      if (!overlaps) {
        occupied.push({ start: cand.start, end: cand.end });
        slopHits.push({
          line: cand.line,
          phrase: cand.phrase,
          label: cand.label,
          advice: cand.advice,
        });
      }
    }
  });
  const slopPenalty = slopHits.length * 3;
  const slopScore = Math.max(0, 20 - slopPenalty);
  for (const hit of slopHits.slice(0, 12)) {
    findings.push({
      metric: 'ai_slop',
      severity: 'high',
      line: hit.line,
      message: `Banned cliché "${hit.phrase}" on line ${hit.line}. Fix: ${hit.advice}`,
    });
  }

  // 3. Customer-Centricity Ratio (15 pts)
  const pronounText = stripTestimonialsAndCtasForPronouns(text);
  const customerMatches = pronounText.match(/\b(?:you|your|yours|yourself|you're|you've|you'll|you'd)\b/gi) || [];
  const brandMatches = pronounText.match(/\b(?:we|our|ours|ourselves|us|we're|we've|we'll|we'd)\b/gi) || [];
  const customerCount = customerMatches.length;
  const brandCount = brandMatches.length;
  const pronounRatio = brandCount === 0
    ? (customerCount > 0 ? Number.POSITIVE_INFINITY : 0)
    : Number((customerCount / brandCount).toFixed(2));

  let customerScore = 0;
  if (wordCount === 0) {
    customerScore = 0;
  } else if (brandCount === 0 && customerCount > 0) {
    customerScore = 15;
  } else if (customerCount === 0 && brandCount === 0) {
    customerScore = 7;
    findings.push({
      metric: 'customer_centricity',
      severity: 'medium',
      line: null,
      message: 'Zero direct "you/your" reader address detected. Speak directly to the buyer.',
    });
  } else if (pronounRatio >= 2.0) {
    customerScore = 15;
  } else if (pronounRatio >= 1.5) {
    customerScore = 12;
  } else if (pronounRatio >= 1.0) {
    customerScore = 8;
  } else if (pronounRatio >= 0.5) {
    customerScore = 4;
  } else {
    customerScore = 1;
  }

  if (wordCount > 0 && brandCount > 0 && pronounRatio < 2.0) {
    findings.push({
      metric: 'customer_centricity',
      severity: pronounRatio < 1.0 ? 'high' : 'medium',
      line: null,
      message: `Customer-to-brand pronoun ratio is ${pronounRatio}:1 (${customerCount} "you/your" vs ${brandCount} "we/our"). Target >= 2.0:1.`,
    });
  }

  // 4. Specificity & Proof Density (20 pts)
  const concretePatterns = [
    /\[\s*INSERT:[^\]]+\]/gi,
    /[$€£₹]\s?\d[\d,.]*(?:k|m|b)?/gi,
    /\b\d+(?:\.\d+)?%/g,
    /\b\d+(?:\.\d+)?\s*(?:x|ms|sec|secs|second|seconds|min|mins|minute|minutes|hr|hrs|hour|hours|day|days|week|weeks|month|months|year|years)\b/gi,
    /\b\d+(?:\.\d+)?\s*\/\s*5\b/g,
    /\b(?:SOC\s*2|HIPAA|GDPR|ISO\s*27001|PCI[- ]DSS|WCAG|G2|Trustpilot)\b/g,
    /\b\d[\d,.]*\+?\b/g,
  ];
  const matchedSpans = new Set();
  for (const pat of concretePatterns) {
    let m;
    const r = new RegExp(pat.source, pat.flags);
    while ((m = r.exec(text)) !== null) {
      // Avoid double counting exact same position or markdown numbered list prefixes "1. "
      const before = text.slice(Math.max(0, m.index - 2), m.index);
      const after = text.slice(m.index + m[0].length, m.index + m[0].length + 2);
      if ((before === '' || /\n/.test(before)) && /^\.\s/.test(after)) continue;
      matchedSpans.add(`${m.index}:${m[0]}`);
    }
  }
  const concreteSignals = matchedSpans.size;

  const vagueHits = [];
  const vagueRegex = new RegExp(`\\b(${VAGUE_INTENSIFIERS.join('|')})\\b`, 'gi');
  lines.forEach((lineText, idx) => {
    let m;
    while ((m = vagueRegex.exec(lineText)) !== null) {
      vagueHits.push({ line: idx + 1, word: m[0] });
    }
  });

  let specificityScore = 0;
  if (wordCount > 0) {
    const densityPer100 = (concreteSignals / Math.max(40, wordCount)) * 100;
    const baseSpec = concreteSignals === 0 ? 4 : Math.min(20, Math.round(densityPer100 * 6.5) + (concreteSignals >= 3 ? 4 : 0));
    const vaguePenalty = Math.max(0, vagueHits.length - 1) * 2;
    specificityScore = Math.max(0, Math.min(20, baseSpec - vaguePenalty));

    if (concreteSignals < 2) {
      findings.push({
        metric: 'specificity',
        severity: 'high',
        line: null,
        message: `Low concrete proof density (${concreteSignals} quantitative/proof signals). Add verified metrics, timeframes, or [INSERT: verified metric] slots.`,
      });
    }
    for (const vh of vagueHits.slice(0, 6)) {
      if (vagueHits.length > 1) {
        findings.push({
          metric: 'specificity',
          severity: 'medium',
          line: vh.line,
          message: `Vague modifier "${vh.word}" on line ${vh.line}. Replace with exact numbers, specs, or timeframe.`,
        });
      }
    }
  }

  // 5. Active Voice & Directness (10 pts)
  const passiveHits = [];
  const passiveRegex = /\b(?:am|is|are|was|were|be|been|being)\s+(?:\w+ly\s+)?([a-z]+ed|built|made|done|seen|known|taken|given|shown|found|told|kept|sent|held|written|driven|chosen|broken|proven|spoken|sold|paid)\b/gi;
  lines.forEach((lineText, idx) => {
    let m;
    while ((m = passiveRegex.exec(lineText)) !== null) {
      const participle = m[1].toLowerCase();
      if (PASSIVE_PARTICIPLE_EXCEPTIONS.has(participle)) continue;
      passiveHits.push({ line: idx + 1, match: m[0] });
    }
  });

  const hedgeHits = [];
  lines.forEach((lineText, idx) => {
    for (const hp of HEDGE_PATTERNS) {
      const r = new RegExp(hp.source, 'gi');
      let m;
      while ((m = r.exec(lineText)) !== null) {
        hedgeHits.push({ line: idx + 1, word: m[0] });
      }
    }
  });

  const activeVoiceScore = wordCount === 0
    ? 0
    : Math.max(0, Number((10 - passiveHits.length * 1.5 - hedgeHits.length * 1.0).toFixed(1)));

  for (const ph of passiveHits.slice(0, 5)) {
    findings.push({
      metric: 'active_voice',
      severity: 'medium',
      line: ph.line,
      message: `Passive construction "${ph.match}" on line ${ph.line}. Rewrite with direct subject + action verb.`,
    });
  }
  for (const hh of hedgeHits.slice(0, 5)) {
    findings.push({
      metric: 'active_voice',
      severity: 'low',
      line: hh.line,
      message: `Weak hedge/filler "${hh.word}" on line ${hh.line}. Cut it for sharper authority.`,
    });
  }

  // 6. Scannability & Structural Rhythm (10 pts)
  const paragraphs = extractProseParagraphs(text);
  const longParagraphs = paragraphs.filter((p) => tokenizeWords(p).length > 60);
  const avgSentenceWords = wordCount > 0 ? Number((wordCount / sentenceCount).toFixed(1)) : 0;
  const sentenceLengths = sentences.map((s) => tokenizeWords(s).length);
  const meanLen = sentenceLengths.length ? sentenceLengths.reduce((a, b) => a + b, 0) / sentenceLengths.length : 0;
  const variance = sentenceLengths.length > 1
    ? sentenceLengths.reduce((acc, len) => acc + (len - meanLen) ** 2, 0) / sentenceLengths.length
    : 0;
  const stdDev = Number(Math.sqrt(variance).toFixed(1));

  const hasHeaders = /^(?:#{1,6}\s+|\[(?:SECTION|H1|H2|EYEBROW)[^\]]*\])/m.test(text);
  const hasBullets = /^(?:[-*+]|\d+\.)\s+/m.test(text);

  let scannabilityScore = wordCount === 0 ? 0 : 10;
  if (wordCount > 0) {
    scannabilityScore -= longParagraphs.length * 2.5;
    if (avgSentenceWords > 22) scannabilityScore -= 3;
    if (wordCount > 120 && !hasHeaders) scannabilityScore -= 2;
    if (wordCount > 120 && !hasBullets) scannabilityScore -= 1.5;
    if (sentenceLengths.length >= 4 && stdDev < 1.8) scannabilityScore -= 1.5;
    scannabilityScore = Math.max(0, Number(scannabilityScore.toFixed(1)));

    if (longParagraphs.length > 0) {
      findings.push({
        metric: 'scannability',
        severity: 'medium',
        line: null,
        message: `${longParagraphs.length} paragraph(s) exceed 60 words. Break walls of text into 1–3 line blocks or bullets.`,
      });
    }
    if (avgSentenceWords > 22) {
      findings.push({
        metric: 'scannability',
        severity: 'medium',
        line: null,
        message: `Average sentence length is ${avgSentenceWords} words (target <= 18). Split dense clauses.`,
      });
    }
  }

  // 7. CTA Friction & Action Clarity (10 pts)
  const ctas = extractCtaCandidates(text);
  const genericCtas = ctas.filter((c) => GENERIC_CTA_REGEX.test(c.label));
  const hasReassurance = REASSURANCE_KEYWORDS.some((rx) => rx.test(text));

  let ctaScore = 0;
  if (wordCount > 0) {
    if (ctas.length === 0) {
      ctaScore = wordCount <= 40 ? 6 : 4;
      findings.push({
        metric: 'cta_clarity',
        severity: 'medium',
        line: null,
        message: 'No explicit CTA block detected (`[PRIMARY CTA]: ...`). Add a value-first CTA + click-trigger reassurance.',
      });
    } else {
      ctaScore = 10;
      ctaScore -= Math.min(8, genericCtas.length * 4);
      if (!hasReassurance) {
        ctaScore -= 2;
        findings.push({
          metric: 'cta_clarity',
          severity: 'medium',
          line: null,
          message: 'No risk-reversal click-trigger detected near CTAs (e.g., "No credit card • Cancel in 1 click").',
        });
      }
      for (const g of genericCtas) {
        findings.push({
          metric: 'cta_clarity',
          severity: 'high',
          line: g.line,
          message: `High-friction generic CTA "${g.label}" on line ${g.line}. Replace with value-first verb + outcome.`,
        });
      }
    }
  }

  const totalScore = Math.round(
    readabilityScore +
    slopScore +
    customerScore +
    specificityScore +
    activeVoiceScore +
    scannabilityScore +
    ctaScore
  );

  return {
    score: Math.min(100, Math.max(0, totalScore)),
    grade: computeGradeLetter(totalScore),
    audience: audienceKey,
    stats: {
      wordCount,
      sentenceCount: wordCount === 0 ? 0 : sentenceCount,
      avgSentenceWords,
      sentenceLengthStdDev: stdDev,
      fkGrade,
      fleschEase,
      slopCount: slopHits.length,
      customerPronouns: customerCount,
      brandPronouns: brandCount,
      pronounRatio: Number.isFinite(pronounRatio) ? pronounRatio : 'infinity',
      concreteSignals,
      vagueIntensifiers: vagueHits.length,
      passiveConstructions: passiveHits.length,
      hedgeWords: hedgeHits.length,
      longParagraphs: longParagraphs.length,
      ctaCount: ctas.length,
      genericCtaCount: genericCtas.length,
      hasClickTriggerReassurance: hasReassurance,
    },
    metrics: {
      readability: { score: readabilityScore, max: 15 },
      aiSlopPurity: { score: slopScore, max: 20 },
      customerCentricity: { score: customerScore, max: 15 },
      specificityProof: { score: specificityScore, max: 20 },
      activeVoice: { score: activeVoiceScore, max: 10 },
      scannability: { score: scannabilityScore, max: 10 },
      ctaClarity: { score: ctaScore, max: 10 },
    },
    slopHits,
    ctas,
    findings,
  };
}

function renderBar(score, max, width = 16) {
  const filled = Math.round((score / max) * width);
  return `${'#'.repeat(Math.max(0, filled))}${'-'.repeat(Math.max(0, width - filled))}`;
}

function formatTerminalReport(result, targetLabel, useColor) {
  const c = useColor
    ? {
        reset: '\x1b[0m',
        bold: '\x1b[1m',
        dim: '\x1b[2m',
        red: '\x1b[31m',
        green: '\x1b[32m',
        yellow: '\x1b[33m',
        cyan: '\x1b[36m',
      }
    : { reset: '', bold: '', dim: '', red: '', green: '', yellow: '', cyan: '' };

  const scoreColor = result.score >= 80 ? c.green : result.score >= 65 ? c.yellow : c.red;
  const pronounSummary = result.stats.brandPronouns === 0 && result.stats.customerPronouns > 0
    ? `${result.stats.customerPronouns}:0 (100% buyer)`
    : `You:We ${result.stats.pronounRatio}:1`;
  const rows = [
    ['Readability & Fluency', result.metrics.readability, `FK Grade ${result.stats.fkGrade}`],
    ['AI-Slop Purity', result.metrics.aiSlopPurity, `${result.stats.slopCount} banned phrase(s)`],
    ['Customer-Centricity', result.metrics.customerCentricity, pronounSummary],
    ['Specificity & Proof', result.metrics.specificityProof, `${result.stats.concreteSignals} concrete / ${result.stats.vagueIntensifiers} vague`],
    ['Active Voice & Direct', result.metrics.activeVoice, `${result.stats.passiveConstructions} passive / ${result.stats.hedgeWords} hedge`],
    ['Scannability & Rhythm', result.metrics.scannability, `Avg ${result.stats.avgSentenceWords}w/sent, ${result.stats.longParagraphs} wall(s)`],
    ['CTA Friction & Clarity', result.metrics.ctaClarity, `${result.stats.ctaCount} CTA(s), ${result.stats.genericCtaCount} generic`],
  ];

  const out = [];
  out.push('');
  out.push(`${c.bold}CRO-LINT REPORT${c.reset} ${c.dim}// ${targetLabel} (${AUDIENCE_PROFILES[result.audience].label})${c.reset}`);
  out.push(`${c.bold}Overall Score:${c.reset} ${scoreColor}${c.bold}${result.score}/100 (Grade ${result.grade})${c.reset} ${c.dim}| Words: ${result.stats.wordCount}${c.reset}`);
  out.push('-'.repeat(78));

  for (const [label, metric, detail] of rows) {
    const pct = metric.score / metric.max;
    const barColor = pct >= 0.8 ? c.green : pct >= 0.6 ? c.yellow : c.red;
    const bar = renderBar(metric.score, metric.max);
    out.push(
      `${label.padEnd(23)} ${barColor}[${bar}]${c.reset} ${String(metric.score).padStart(4)}/${String(metric.max).padEnd(2)}  ${c.dim}${detail}${c.reset}`
    );
  }

  out.push('-'.repeat(78));
  if (result.findings.length === 0) {
    out.push(`${c.green}Clean pass — zero high-priority CRO copy defects detected.${c.reset}`);
  } else {
    out.push(`${c.bold}Top Actionable Findings (${result.findings.length}):${c.reset}`);
    for (const f of result.findings.slice(0, 15)) {
      const tagColor = f.severity === 'high' ? c.red : f.severity === 'medium' ? c.yellow : c.cyan;
      out.push(`  ${tagColor}[${f.severity.toUpperCase()}]${c.reset} ${f.message}`);
    }
  }
  out.push('');
  return out.join('\n');
}

function parseCliArgs(argv) {
  const args = {
    file: null,
    stdin: false,
    json: false,
    noColor: false,
    audience: 'b2b',
    minScore: null,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const tok = argv[i];
    if (tok === '--stdin') args.stdin = true;
    else if (tok === '--json') args.json = true;
    else if (tok === '--no-color') args.noColor = true;
    else if (tok === '-h' || tok === '--help') args.help = true;
    else if (tok === '--audience' && argv[i + 1]) args.audience = argv[++i].toLowerCase();
    else if (tok.startsWith('--audience=')) args.audience = tok.split('=')[1].toLowerCase();
    else if (tok === '--min-score' && argv[i + 1]) args.minScore = Number(argv[++i]);
    else if (tok.startsWith('--min-score=')) args.minScore = Number(tok.split('=')[1]);
    else if (!tok.startsWith('-') && !args.file) args.file = tok;
  }
  return args;
}

function printHelp() {
  console.log(`Usage: node scripts/cro-lint.mjs <file> [options]

Options:
  --stdin                 Read copy from standard input
  --audience <type>       b2c | b2b | technical (default: b2b)
  --min-score <0-100>     Exit with code 1 if score is below threshold
  --json                  Output machine-readable JSON
  --no-color              Disable ANSI terminal colors
  -h, --help              Show this help text`);
}

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

export async function runCli(argv = process.argv.slice(2)) {
  const args = parseCliArgs(argv);
  if (args.help || (!args.file && !args.stdin)) {
    printHelp();
    return args.help ? 0 : 1;
  }

  if (!AUDIENCE_PROFILES[args.audience]) {
    console.error(`Error: Unknown audience "${args.audience}". Choose b2c, b2b, or technical.`);
    return 1;
  }

  let content = '';
  let label = 'stdin';
  if (args.stdin) {
    content = await readStdin();
  } else {
    const resolved = path.resolve(process.cwd(), args.file);
    if (!fs.existsSync(resolved)) {
      console.error(`Error: File not found: ${resolved}`);
      return 1;
    }
    content = fs.readFileSync(resolved, 'utf8');
    label = path.relative(process.cwd(), resolved) || path.basename(resolved);
  }

  const result = analyzeCopy(content, { audience: args.audience });
  if (args.json) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    const useColor = !args.noColor && !process.env.NO_COLOR && process.stdout.isTTY;
    console.log(formatTerminalReport(result, label, Boolean(useColor)));
  }

  if (args.minScore !== null && !Number.isNaN(args.minScore) && result.score < args.minScore) {
    if (!args.json) {
      console.error(`FAIL: Score ${result.score} is below --min-score ${args.minScore}`);
    }
    return 1;
  }
  return 0;
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href;
if (isMain) {
  runCli().then((code) => process.exit(code));
}
