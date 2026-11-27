#!/usr/bin/env node
'use strict';

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const ENGINE = path.join(
  ROOT,
  'source',
  'article-to-knowledge-cards-1.1.1',
  'src',
  'card-engine.js'
);
const SAMPLE = path.join(
  ROOT,
  'source',
  'article-to-knowledge-cards-1.1.1',
  'src',
  'sample-street-trees.md'
);
const EXPECTED_SHA256 =
  'f1d43fbb978abe4f7dd9b72e6139fc625fa66e48bb00d01c1aa496881a14417e';

function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

function assert(condition, message) {
  if (!condition) {
    console.error('FAIL: ' + message);
    process.exitCode = 1;
  }
}

const actualHash = sha256(ENGINE);
console.log('engine: ' + ENGINE);
console.log('sha256: ' + actualHash);
assert(actualHash === EXPECTED_SHA256, 'engine hash does not match v1.1.1');

const Engine = require(ENGINE);
const text = fs.readFileSync(SAMPLE, 'utf8');
const result = Engine.generate(text);

const summary = {
  cards: result.cards.length,
  candidates: result.stats.candidates,
  rejected: result.stats.rejected,
  missingExplanations: result.stats.plainGaps,
  coreKnowledge: result.cards.map((card) => card.core)
};

console.log(JSON.stringify(summary, null, 2));

assert(summary.cards === 3, 'expected 3 cards');
assert(summary.candidates === 9, 'expected 9 candidates');
assert(summary.rejected === 6, 'expected 6 rejected candidates');
assert(summary.missingExplanations === 1, 'expected 1 missing explanation');
assert(summary.coreKnowledge.length === 3, 'expected 3 core statements');

if (process.exitCode) {
  console.error('Verification failed.');
} else {
  console.log('Verification passed: source hash and expected output match.');
}
