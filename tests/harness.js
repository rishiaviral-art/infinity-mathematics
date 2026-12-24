// Runs the Apps Script code in Node, with in-memory stand-ins for the Google services it uses.
const assert = require('assert'), fs = require('fs'), vm = require('vm'), crypto = require('crypto'), path = require('path');
module.exports = function load({standalone = false} = {}) {
  const tabs = {}, cache = new Map(), mail = [];
  const sheet = () => {
    const rows = [];
    return {
      rows, getLastRow: () => rows.length, appendRow: r => rows.push(r.slice()),
      deleteRow: n => rows.splice(n - 1, 1), getDataRange: () => ({getValues: () => rows.map(r => r.slice())}),
      getRange: (r, c) => ({setValue: v => { rows[r - 1][c - 1] = v; }})
    };
  };
  const ss = {getSheetByName: n => tabs[n] || null, insertSheet: n => (tabs[n] = sheet())};
  const props = new Map(), created = [];
  const ctx = {
    console, Date, Math, JSON,
    SpreadsheetApp: {getActiveSpreadsheet: () => standalone ? null : ss,
      create: name => { created.push(name); return Object.assign({getId: () => 'sheet-1'}, ss); },
      openById: id => { assert.strictEqual(id, 'sheet-1'); return ss; }},
    PropertiesService: {getScriptProperties: () => ({getProperty: k => props.get(k) || null, setProperty: (k, v) => props.set(k, v)})},
    Session: {getEffectiveUser: () => ({getEmail: () => 'teacher@example.com'})},
    MailApp: {sendEmail: (to, subject, body) => mail.push({to, subject, body}), getRemainingDailyQuota: () => 100},
    CacheService: {getScriptCache: () => ({
      get: k => { const e = cache.get(k); return e && e.until > Date.now() ? e.v : null; },
      put: (k, v, s) => cache.set(k, {v, until: Date.now() + s * 1000}), remove: k => cache.delete(k)})},
    LockService: {getScriptLock: () => ({waitLock() {}, releaseLock() {}})},
    Utilities: {
      getUuid: () => crypto.randomUUID(), DigestAlgorithm: {SHA_256: 'sha256'},
      computeDigest: (a, s) => crypto.createHash(a).update(s).digest(), base64EncodeWebSafe: b => b.toString('base64url')},
    ContentService: {MimeType: {JSON: 'json'}, createTextOutput: t => ({text: t, setMimeType() { return this; }})}
  };
  vm.createContext(ctx);
  for (const f of ['Questions.gs', 'Code.gs'])
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'apps-script', f), 'utf8'), ctx, {filename: f});
  ctx.setup();
  const call = body => JSON.parse(ctx.doPost({postData: {contents: JSON.stringify(body)}}).text);
  const signIn = email => {
    call({action: 'requestCode', email});
    const code = mail[mail.length - 1].body.match(/\d{6}/)[0];
    return call({action: 'verifyCode', email, code}).token;
  };
  return {ctx, tabs, cache, mail, call, signIn, created};
};
