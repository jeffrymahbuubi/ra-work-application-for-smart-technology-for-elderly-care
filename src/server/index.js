import express from 'express';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { priority } from '../public/priority.js';

const app = express();
const database = new DatabaseSync(fileURLToPath(new URL('./elderly-care.sqlite', import.meta.url)));
database.exec(`PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS cases (id TEXT PRIMARY KEY, medical_number TEXT UNIQUE NOT NULL, data TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS events (sequence INTEGER PRIMARY KEY AUTOINCREMENT, id TEXT UNIQUE NOT NULL, case_id TEXT NOT NULL REFERENCES cases(id), occurred_at TEXT NOT NULL, data TEXT NOT NULL);`);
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
app.get('/api/data', (req, res) => res.json(readData()));
const required = (object, key, max = 1000) => typeof object[key] === 'string' && object[key].trim().length > 0 && object[key].length <= max;
const text = (object, key, max = 10000) => object[key] === undefined || (typeof object[key] === 'string' && object[key].length <= max);
const image = value => !value || (typeof value === 'string' && value.length <= 6000000 && /^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(value));
app.post('/api/cases', (req, res) => {
  const p = req.body;
  if (!p || !['id','name','medicalNumber','identity','address','sex','welfare'].every(key => required(p, key, key === 'address' ? 250 : 100)) || !['contactName','contactPhone','notes'].every(key => text(p,key)) || !Array.isArray(p.diagnoses) || !Array.isArray(p.services) || ![...p.diagnoses,...p.services].every(v => typeof v === 'string' && v.length <= 150) || !image(p.genogram)) return res.status(400).json({error:'請確認個案資料'});
  const y = Number(p.birthYear), m = Number(p.birthMonth), d = Number(p.birthDay), date = new Date(y + 1911, m - 1, d);
  if (!Number.isInteger(y) || y < 1 || y > 999 || date.getFullYear() !== y + 1911 || date.getMonth() !== m - 1 || date.getDate() !== d || !['男','女'].includes(p.sex) || !['一般戶','低收','中低收','身心障礙'].includes(p.welfare)) return res.status(400).json({error:'請確認生日及選項'});
  try { database.prepare('INSERT INTO cases (id, medical_number, data) VALUES (?, ?, ?)').run(p.id, p.medicalNumber.trim(), JSON.stringify(p)); }
  catch { return res.status(400).json({error:'病歷號或個案編號已存在'}); }
  return res.status(201).json(p);
});
app.post('/api/events', (req, res) => {
  const e = req.body;
  if (!e || !['id','caseId','occurredAt','location','note','author','role'].every(key => required(e,key,key === 'note' ? 10000 : 200)) || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(e.occurredAt) || Number.isNaN(Date.parse(e.occurredAt)) || !['yes','no'].includes(e.urgent) || !['','yes','no'].includes(e.change) || !['','yes','no'].includes(e.review) || !['居服員','督導','護理師','醫師','其他'].includes(e.role) || !image(e.photo)) return res.status(400).json({error:'請確認事件資料'});
  for (const key of ['pulse','systolic','diastolic','oxygen','glucose']) if (!text(e,key,30) || (e[key] && (!Number.isFinite(Number(e[key])) || Number(e[key]) < 0 || (key === 'oxygen' && Number(e[key]) > 100)))) return res.status(400).json({error:'請確認生命徵象'});
  if (!database.prepare('SELECT id FROM cases WHERE id = ?').get(e.caseId)) return res.status(400).json({error:'找不到個案'});
  try { database.prepare('INSERT INTO events (id, case_id, occurred_at, data) VALUES (?, ?, ?, ?)').run(e.id,e.caseId,e.occurredAt,JSON.stringify(e)); }
  catch { return res.status(400).json({error:'事件編號已存在'}); }
  return res.status(201).json(e);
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
