import express from 'express';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { priority } from '../public/priority.js';

const app = express();
const database = new DatabaseSync(process.env.ELDERLY_CARE_DB || fileURLToPath(new URL('./elderly-care.sqlite', import.meta.url)));
database.exec(`PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS cases (id TEXT PRIMARY KEY, medical_number TEXT UNIQUE NOT NULL, data TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS events (sequence INTEGER PRIMARY KEY AUTOINCREMENT, id TEXT UNIQUE NOT NULL, case_id TEXT NOT NULL REFERENCES cases(id), occurred_at TEXT NOT NULL, data TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS app_state (id INTEGER PRIMARY KEY CHECK(id = 1), revision INTEGER NOT NULL);
  INSERT OR IGNORE INTO app_state VALUES (1, 0);`);
app.use('/api/changes', express.json({ limit: '100mb' }));
app.use(express.json({ limit: '10mb' }));
const rootFile = name => fileURLToPath(new URL(`../../${name}`, import.meta.url));
const publicFile = name => fileURLToPath(new URL(`../public/${name}`, import.meta.url));
app.get('/', (req, res) => res.sendFile(publicFile('index.html')));
app.get('/reference', (req, res) => res.sendFile(rootFile('index.html')));
for (const name of ['option-1-worklist.html', 'option-2-board.html', 'option-3-client-timeline.html']) {
  app.get(`/${name}`, (req, res) => res.sendFile(fileURLToPath(new URL(`../reference/${name}`, import.meta.url))));
}
for (const page of ['worklist', 'board', 'timeline']) app.get(`/${page}`, (req, res) => res.sendFile(publicFile('results.html')));
app.get('/results.js', (req, res) => res.sendFile(publicFile('results.js')));
app.get('/priority.js', (req, res) => res.sendFile(publicFile('priority.js')));
const readData = () => ({
  cases: database.prepare('SELECT data FROM cases ORDER BY rowid').all().map(row => JSON.parse(row.data)),
  events: database.prepare('SELECT data, sequence FROM events ORDER BY sequence').all().map(row => ({...JSON.parse(row.data), createdAt: row.sequence})),
});
const revision = () => database.prepare('SELECT revision FROM app_state WHERE id = 1').get().revision;
const bumpRevision = () => database.prepare('UPDATE app_state SET revision = revision + 1 WHERE id = 1').run();
const sendData = res => res.set('X-Data-Revision', String(revision())).json(readData());
app.get('/api/data', (req, res) => sendData(res));
const required = (object, key, max = 1000) => typeof object[key] === 'string' && object[key].trim().length > 0 && object[key].length <= max;
const text = (object, key, max = 10000) => object[key] === undefined || (typeof object[key] === 'string' && object[key].length <= max);
const image = value => !value || (typeof value === 'string' && value.length <= 6000000 && /^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(value));
function validCase(p) {
  if (!p || !['id','name','medicalNumber','identity','address','sex','welfare'].every(key => required(p, key, key === 'address' ? 250 : 100)) || !['contactName','contactPhone','notes'].every(key => text(p,key)) || !Array.isArray(p.diagnoses) || !Array.isArray(p.services) || ![...p.diagnoses,...p.services].every(v => typeof v === 'string' && v.length <= 150) || !image(p.genogram) || !image(p.avatar)) return false;
  const y = Number(p.birthYear), m = Number(p.birthMonth), d = Number(p.birthDay), date = new Date(y + 1911, m - 1, d);
  return Number.isInteger(y) && y >= 1 && y <= 999 && Number.isInteger(m) && Number.isInteger(d) && date.getFullYear() === y + 1911 && date.getMonth() === m - 1 && date.getDate() === d && ['男','女'].includes(p.sex) && ['一般戶','低收','中低收','身心障礙'].includes(p.welfare);
}
function validEvent(e) {
  if (!e || !['id','caseId','occurredAt','location','note','author','role'].every(key => required(e,key,key === 'note' ? 10000 : 200)) || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(e.occurredAt) || Number.isNaN(Date.parse(e.occurredAt)) || !['yes','no'].includes(e.urgent) || !['','yes','no'].includes(e.change) || !['','yes','no'].includes(e.review) || !['居服員','督導','護理師','醫師','其他'].includes(e.role) || !image(e.photo)) return false;
  return ['pulse','systolic','diastolic','oxygen','glucose'].every(key => text(e,key,30) && (!e[key] || (Number.isFinite(Number(e[key])) && Number(e[key]) >= 0 && (key !== 'oxygen' || Number(e[key]) <= 100))));
}
const insertCase = database.prepare('INSERT INTO cases (id, medical_number, data) VALUES (?, ?, ?)');
const insertEvent = database.prepare('INSERT INTO events (id, case_id, occurred_at, data) VALUES (?, ?, ?, ?)');
app.post('/api/cases', (req, res) => {
  const p = req.body;
  if (!validCase(p)) return res.status(400).json({error:'請確認個案資料'});
  try { database.exec('BEGIN'); insertCase.run(p.id,p.medicalNumber.trim(),JSON.stringify(p)); bumpRevision(); database.exec('COMMIT'); }
  catch { database.exec('ROLLBACK'); return res.status(400).json({error:'病歷號或個案編號已存在'}); }
  return res.status(201).json(p);
});
app.post('/api/events', (req, res) => {
  const e = req.body;
  if (!validEvent(e)) return res.status(400).json({error:'請確認事件資料'});
  try { database.exec('BEGIN'); insertEvent.run(e.id,e.caseId,e.occurredAt,JSON.stringify(e)); bumpRevision(); database.exec('COMMIT'); }
  catch { database.exec('ROLLBACK'); return res.status(400).json({error:'找不到個案或事件編號已存在'}); }
  return res.status(201).json(e);
});
app.post('/api/changes', (req, res) => {
  const input = req.body;
  if (!input || !['cases','events','deleteCases','deleteEvents'].every(key => Array.isArray(input[key])) || !Number.isSafeInteger(input.revision) || !input.cases.every(validCase) || !input.events.every(validEvent) || ![...input.deleteCases,...input.deleteEvents].every(id => typeof id === 'string' && id.length > 0 && id.length <= 200)) return res.status(400).json({error:'資料不完整或格式不正確，請檢查後再試'});
  const duplicate = values => new Set(values).size !== values.length;
  if (duplicate(input.cases.map(p => p.id)) || duplicate(input.events.map(e => e.id)) || duplicate(input.deleteCases) || duplicate(input.deleteEvents) || input.cases.some(p => input.deleteCases.includes(p.id)) || input.events.some(e => input.deleteEvents.includes(e.id))) return res.status(400).json({error:'資料編號重複'});
  let transactionStarted = false;
  try {
    database.exec('BEGIN IMMEDIATE');
    transactionStarted = true;
    if (input.revision !== revision()) { database.exec('ROLLBACK'); return res.status(409).json({error:'資料已在其他頁面變更，請重新整理後再試'}); }
    const deleteEvent = database.prepare('DELETE FROM events WHERE id = ?');
    const deleteCase = database.prepare('DELETE FROM cases WHERE id = ?');
    for (const id of input.deleteEvents) deleteEvent.run(id);
    for (const id of input.deleteCases) deleteCase.run(id);
    const putCase = database.prepare('INSERT INTO cases (id, medical_number, data) VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET medical_number=excluded.medical_number, data=excluded.data');
    const putEvent = database.prepare('INSERT INTO events (id, case_id, occurred_at, data) VALUES (?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET case_id=excluded.case_id, occurred_at=excluded.occurred_at, data=excluded.data');
    for (const p of input.cases) putCase.run(p.id,p.medicalNumber.trim(),JSON.stringify(p));
    for (const e of input.events) putEvent.run(e.id,e.caseId,e.occurredAt,JSON.stringify(e));
    bumpRevision(); database.exec('COMMIT');
  } catch { if (transactionStarted) database.exec('ROLLBACK'); return res.status(400).json({error:'無法儲存：請確認病歷號未重複且所有事件都屬於現有個案'}); }
  return sendData(res);
});
app.get('/incidents.csv', (req, res) => {
  const {cases, events} = readData();
  const headings = ['event_id','case_id','case_name','medical_number','occurred_at','location','urgent','recent_change','review_requested','pulse','systolic','diastolic','oxygen','glucose','note','author','role','review_status','review_reason'];
  const cell = value => { let s = String(value ?? ''); if (/^[\s\u0000-\u001f]*[=+\-@]/.test(s) || /^[\t\r\n]/.test(s)) s = "'" + s; return '"' + s.replaceAll('"','""') + '"'; };
  const rows = events.map(e => { const p = cases.find(c => c.id === e.caseId); return [e.id,e.caseId,p?.name,p?.medicalNumber,e.occurredAt,e.location,e.urgent,e.change,e.review,e.pulse,e.systolic,e.diastolic,e.oxygen,e.glucose,e.note,e.author,e.role,priority(e).title,priority(e).reason].map(cell).join(','); });
  res.set('Content-Disposition','attachment; filename="incidents.csv"').type('text/csv; charset=utf-8').send('\ufeff' + [headings.join(','),...rows].join('\r\n') + '\r\n');
});
app.use((error, req, res, next) => res.status(error.status || 500).json({error:'資料無法處理，請確認後重試'}));
const port = process.env.PORT || 3001;
app.listen(port, '127.0.0.1', () => console.log(`Open http://localhost:${port}`));
