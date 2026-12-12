// Parser tests. Run from the repo folder with:  node --test
// Phrases live in parser-phrases.json. Add every field misfire there: write what the
// parser SHOULD return, and mark it "known_issue" until the parser is fixed.
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadParser } = require('./app.js');
const phrases = require('./parser-phrases.json');

const P = loadParser();

for (const { say, bag = [], expect, known_issue } of phrases) {
  test(say, { todo: known_issue || false }, () => {
    P.setBag(bag.map(name => ({ name, note: '' })));
    const got = P.parse(say);
    for (const [k, v] of Object.entries(expect)) assert.equal(got[k], v, `${k} for "${say}"`);
  });
}

test('number words become digits', () => {
  assert.equal(P.digitize('hole twelve, twenty-two feet, par three'), 'hole 12, 22 feet, par 3');
});

test('common-word discs need a cue word', () => {
  P.setBag([]);
  assert.equal(P.findDisc('stay in the safe zone'), '');
  assert.equal(P.findDisc('zone out before you putt'), '');
  assert.equal(P.findDisc('I threw my zone'), 'Zone');
});

test('repeated letters still find the disc', () => {
  P.setBag([]);
  assert.equal(P.findDisc('threw the buzzzz'), 'Buzzz');
  assert.equal(P.findDisc('threw the buz'), 'Buzzz');
});

test('"flat" as a place is not a shot', () => {
  assert.equal(P.findShot('land on the flat spot'), '');
  assert.equal(P.findShot('threw it flat'), 'flat');
});

test('eagle the disc is not an eagle score', () => {
  assert.equal(P.findResult('threw my eagle', 'Eagle'), '');
  assert.equal(P.findResult('made an eagle', ''), 'Eagle');
});

test('notes with no punctuation are split at cue words', () => {
  assert.deepEqual([...P.splitClauses('threw my buzz OB left land short')], ['threw my buzz', 'OB left', 'land short']);
});
