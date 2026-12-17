import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import ts from 'typescript';

const source = readFileSync(new URL('../lib/platform-quiz.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { getResult, questions } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);

test('representative product decisions', () => {
  const cases = [
    ['desktop team subscription', [0, 0, 0, 0, 0, 1, 0, 0], 'web'],
    ['daily paid iPhone habit', [1, 0, 3, 0, 0, 0, 1, 1], 'ios'],
    ['Android audience supported by ads', [1, 0, 2, 1, 2, 0, 2, 1], 'android'],
    ['occasional cross-device utility', [2, 2, 1, 2, 3, 0, 3, 0], 'web'],
    ['team on the move with offline requirements', [1, 0, 2, 1, 0, 2, 3, 1], 'android'],
    ['Android audience overrides paid iOS tendency', [1, 0, 2, 1, 0, 0, 3, 1], 'android'],
    ['web skills do not override deep mobile needs', [1, 0, 3, 0, 0, 0, 0, 0], 'ios'],
  ];
  for (const [label, answers, expected] of cases) assert.equal(getResult(answers).winner, expected, label);
});

test('team setting changes the recommendation when other needs are balanced', () => {
  const desk = getResult([2, 1, 2, 0, 3, 1, 3, 1]);
  const field = getResult([2, 1, 2, 0, 3, 2, 3, 1]);
  assert.equal(desk.winner, 'web');
  assert.equal(field.winner, 'ios');
});

test('all answer combinations have personalised reasons and correct close-call detection', () => {
  let total = 0;
  const outcomes = new Set();
  function visit(answers) {
    if (answers.length < questions.length) {
      questions[answers.length].options.forEach((_, i) => visit([...answers, i]));
      return;
    }
    const result = getResult(answers);
    outcomes.add(result.winner);
    assert.ok(result.reasons.length >= 2 && result.reasons.length <= 3);
    for (const reason of result.reasons) assert.ok(answers.some((a, i) => questions[i].options[a].reasons[result.winner] === reason));
    const scores = Object.values(result.scores).sort((a, b) => b - a);
    assert.equal(result.scores[result.winner], scores[0]);
    assert.equal(Boolean(result.closeCall), scores[0] - scores[1] <= 4);
    total++;
  }
  visit([]);
  assert.equal(total, 15552);
  assert.equal(outcomes.size, 3);
});

test('rejects incomplete or invalid answers', () => {
  for (const answers of [[], [0], Array(8).fill(-1), Array(8).fill(99), Array(8).fill(0.5)]) {
    assert.throws(() => getResult(answers), /Answer all eight/);
  }
});
