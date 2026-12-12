// Saved-data tests: migrate(), load() and the backup reminder. Run with:  node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadStorage } = require('./app.js');

// What a player's phone holds today (schema v1, before this change).
const V1 = {
  v: 1, player: 'Sam', theme: 'dark',
  bag: [{ name: 'Buzzz', note: 'Z 177' }],
  courses: [{
    id: 'c1', name: "Ol' Colony", area: 'Tuscaloosa County', q: 'x',
    layouts: [{
      id: 'l1', name: 'Main', active: true, updated: 1765500000000,
      holes: [
        { n: 1, par: '3', dist: '280', pos: '', disc: 'Buzzz', line: 'hyzer', ob: 'Road left', landing: '', hazards: '', notes: '',
          log: [{ t: 1765500000000, text: 'threw my buzz', disc: 'Buzzz', shot: 'hyzer', result: 'Par' }] },
        { n: 2, par: '', dist: '', pos: '', disc: '', line: '', ob: '', landing: '', hazards: '', notes: '', log: [] },
      ],
    }],
  }],
};
const clone = o => JSON.parse(JSON.stringify(o));
// Objects from the sandbox have a different Object prototype, so compare as plain JSON.
const plain = o => JSON.parse(JSON.stringify(o));

test('the storage key never changes', () => {
  assert.equal(loadStorage().KEY, 'discpal.v1');
});

test('v1 data loads, keeps every note, and gains the backup field', () => {
  const S = loadStorage({ 'discpal.v1': JSON.stringify(V1) });
  const db = plain(S.getDb());
  assert.equal(db.v, S.SCHEMA);
  assert.deepEqual(db.backup, { last: 0, snooze: 0 });
  const { v, backup, ...rest } = db;
  const { v: _v, ...old } = V1;
  assert.deepEqual(rest, old, 'nothing else changed');
});

test('upgraded data is saved, with a copy of the old data kept', () => {
  const raw = JSON.stringify(V1);
  const S = loadStorage({ 'discpal.v1': raw });
  const store = S.localStorage.dump();
  assert.equal(store['discpal.v1.before-v2'], raw);
  assert.equal(JSON.parse(store['discpal.v1']).v, 2);
});

test('current data loads unchanged and makes no extra copy', () => {
  const S0 = loadStorage({ 'discpal.v1': JSON.stringify(V1) });
  const now = JSON.stringify(S0.getDb());
  const S = loadStorage({ 'discpal.v1': now });
  assert.equal(JSON.stringify(S.getDb()), now);
  assert.equal(S.localStorage.dump()['discpal.v1.before-v2'], undefined);
});

test('migrate is safe to run twice', () => {
  const S = loadStorage();
  const once = plain(S.migrate(clone(V1)));
  assert.deepEqual(plain(S.migrate(clone(once))), once);
});

test('unreadable data is kept aside, not wiped', () => {
  const S = loadStorage({ 'discpal.v1': '{"courses":[ broken' });
  const store = S.localStorage.dump();
  assert.equal(store['discpal.v1.unreadable'], '{"courses":[ broken');
  assert.ok(Array.isArray(S.getDb().courses), 'app starts fresh');
});

test('a new phone starts with current data', () => {
  const S = loadStorage();
  const db = S.getDb();
  assert.equal(db.v, S.SCHEMA);
  assert.equal(db.courses.length, 4);
  assert.equal(S.migrate(clone(plain(db))).v, S.SCHEMA);
});

test('migrate rejects files that are not Disc Pal data', () => {
  const S = loadStorage();
  for (const bad of [null, 42, 'x', {}, { courses: 'no' }]) assert.equal(S.migrate(bad), null);
});

test('migrate fills gaps in old or hand-edited backups', () => {
  const S = loadStorage();
  const d = plain(S.migrate({ courses: [{ name: 'X', layouts: [{ name: 'Main', holes: [{ par: 3 }, null] }] }] }));
  assert.deepEqual(d.bag, []);
  const h = d.courses[0].layouts[0].holes;
  assert.equal(h[0].par, '3');
  assert.equal(h[0].notes, '');
  assert.deepEqual(h[1].log, []);
  assert.equal(h[1].n, 2);
  assert.ok(d.courses[0].id && d.courses[0].layouts[0].id);
});

test('newer data from a later version is not downgraded', () => {
  const S = loadStorage();
  const d = S.migrate({ ...clone(V1), v: 99, future: { a: 1 } });
  assert.equal(d.v, 99);
  assert.deepEqual(plain(d.future), { a: 1 });
});

test('rounds since backup: one per course per day', () => {
  const S = loadStorage();
  const day = 864e5, t0 = new Date(2026, 11, 1, 12).getTime();
  const d = S.migrate(clone(V1));
  const log = d.courses[0].layouts[0].holes[1].log;
  log.length = 0;
  d.courses[0].layouts[0].holes[0].log.length = 0;
  for (let i = 0; i < 5; i++) { log.push({ t: t0 + i * day }); log.push({ t: t0 + i * day + 60000 }); }
  assert.equal(S.roundsSinceBackup(d), 5);
  d.backup.last = t0 + 2.5 * day;
  assert.equal(S.roundsSinceBackup(d), 2);
  d.backup.snooze = t0 + 3.5 * day;
  assert.equal(S.roundsSinceBackup(d), 1);
  assert.equal(S.BACKUP_EVERY, 5);
});
