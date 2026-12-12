// Loads pieces of the app's script from index.html into a sandbox so Node can test them.
// No dependencies: uses only Node's built-in modules.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const script = html.split('<script>')[1].split('</script>')[0];

// Returns the code between two section markers, e.g. section('voice parsing', 'speech').
function section(from, to) {
  const a = script.indexOf(`/* ---------- ${from} ---------- */`);
  const b = script.indexOf(`/* ---------- ${to} ---------- */`);
  if (a < 0 || b < 0 || b < a) throw new Error(`Section markers not found: ${from} → ${to}`);
  return script.slice(a, b);
}

// A localStorage stand-in backed by a Map.
function fakeStorage(initial = {}) {
  const m = new Map(Object.entries(initial));
  return {
    getItem: k => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => { m.set(k, String(v)); },
    removeItem: k => { m.delete(k); },
    dump: () => Object.fromEntries(m),
  };
}

// Runs the storage section against a fake localStorage. Returns its functions and the loaded db.
function loadStorage(initial = {}) {
  const localStorage = fakeStorage(initial);
  const el = { textContent: '', classList: { add() {}, remove() {} } };
  const ctx = vm.createContext({
    localStorage,
    navigator: {},
    document: { querySelector: () => el, addEventListener() {}, hidden: false },
    setTimeout, clearTimeout, Date, JSON, Math,
  });
  const api = vm.runInContext(
    section('storage', 'disc names') +
      ';({migrate,load,fresh,save,roundsSinceBackup,SCHEMA,KEY,BACKUP_EVERY,getDb:()=>db})',
    ctx
  );
  return { ...api, localStorage };
}

// Runs the disc names + voice parsing sections. setBag() sets the player's bag.
function loadParser() {
  const ctx = vm.createContext({ document: { querySelector: () => ({}) } });
  return vm.runInContext(
    'let db={bag:[]};const $=()=>({});const esc=s=>String(s);' +
      section('disc names', 'speech') +
      ';({parse,findDisc,findShot,findResult,digitize,splitClauses,setBag:b=>{db.bag=b}})',
    ctx
  );
}

module.exports = { loadStorage, loadParser, section };
