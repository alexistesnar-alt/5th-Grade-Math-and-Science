const http = require('http'), fs = require('fs'), vm = require('vm'), url = require('url');
const SITEDIR = '/home/claude/5th-grade-math-and-science/';
const CODE = process.argv[2];
const store = {}, props = {}; let panels = {}, pid = 0; const stats = { fetches: 0 };
const ctx = { console, JSON, Math, Date, Object, Array, String, Number, RegExp, encodeURI, encodeURIComponent, decodeURIComponent };
ctx.UrlFetchApp = { fetchAll: reqs => reqs.map(r => { stats.fetches++; const pth = decodeURI(r.url.replace(/^https:\/\/alexistesnar-alt\.github\.io\/5th-Grade-Math-and-Science\//, '')); const f = SITEDIR + pth;
  const ok = fs.existsSync(f) && fs.statSync(f).isFile(); return { getResponseCode: () => ok ? 200 : 404, getContentText: () => ok ? fs.readFileSync(f, 'utf8') : 'nf' }; }) };
ctx.CacheService = { getScriptCache: () => ({ put: (k, v) => { if (Buffer.byteLength(v) > 102400) throw new Error('too big'); store[k] = v; }, get: k => store[k] === undefined ? null : store[k], getAll: ks => { const o = {}; ks.forEach(k => { if (store[k] !== undefined) o[k] = store[k]; }); return o; },
  putAll: (o, t) => { for (const k in o) { if (Buffer.byteLength(o[k]) > 100 * 1024) throw new Error('cache value too big ' + k); if (k.length > 250) throw new Error('key too long'); } Object.assign(store, o); } }) };
ctx.PropertiesService = { getScriptProperties: () => ({ getProperty: k => props[k] || null, setProperty: (k, v) => { props[k] = v; } }) };
ctx.ScriptApp = { getService: () => ({ getUrl: () => 'http://127.0.0.1:8899/a/macros/k12bcs.org/s/TEST/exec' }) };
function out(kind, body) { const o = { kind, body, title: '', mime: 'text', setTitle(t) { this.title = t; return this; }, addMetaTag() { return this; }, setXFrameOptionsMode() { return this; }, setMimeType(m) { this.mime = m; return this; } }; return o; }
ctx.HtmlService = { createHtmlOutput: h => out('html', h), XFrameOptionsMode: { ALLOWALL: 'ALLOWALL' } };
ctx.ContentService = { createTextOutput: t => out('text', t), MimeType: { JAVASCRIPT: 'js' } };
vm.createContext(ctx); vm.runInContext(fs.readFileSync(CODE, 'utf8'), ctx, { filename: 'Code.gs' });
http.createServer((req, res) => {
  const u = url.parse(req.url, true);
  const m = /^\/macros\/s\/TEST\/exec(\/.*)?$/.exec(u.pathname);
  if (!m) { res.writeHead(404); return res.end('no'); }
  const e = { pathInfo: m[1] ? decodeURIComponent(m[1].slice(1)) : '', parameter: Object.assign({}, u.query) };
  let o; try { o = ctx.doGet(e); } catch (err) { console.log('DOGET ERROR', req.url, err.stack); res.writeHead(500); return res.end(String(err)); }
  const id = ++pid; panels[id] = o;
  if (o.kind === 'html') { res.writeHead(200, { 'content-type': 'text/html' }); return res.end('<!DOCTYPE html><html><head><title>' + o.title + '</title></head><body style="margin:0"><iframe id="sandboxFrame" sandbox="allow-downloads allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-top-navigation-by-user-activation" src="http://127.0.0.1:8898/panel/' + id + '" style="border:0;width:100%;height:100vh"></iframe></body></html>'); }
  res.writeHead(302, { location: 'http://127.0.0.1:8898/echo/' + id }); res.end();
}).listen(8899);
http.createServer((req, res) => {
  const m = /^\/(panel|echo)\/(\d+)/.exec(req.url); const o = m && panels[m[2]];
  if (!o) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': m[1] === 'panel' ? 'text/html; charset=utf-8' : (o.mime === 'js' ? 'application/javascript; charset=utf-8' : 'text/plain') });
  res.end(o.body);
}).listen(8898);
setInterval(() => fs.writeFileSync('/home/claude/gas/stats.json', JSON.stringify({ fetches: stats.fetches, keys: Object.keys(store).length })), 2000);
console.log('emulator up');
