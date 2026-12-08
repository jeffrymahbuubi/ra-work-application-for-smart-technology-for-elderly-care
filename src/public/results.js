import { priority } from '/priority.js';
const escapeText = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const content = document.querySelector('#content');
function badge(p) { return `<span class="badge ${p.status}">${escapeText(p.title)}</span>`; }
fetch('/api/data').then(r => { if (!r.ok) throw new Error(); return r.json(); }).then(data => {
  const eventsFor = id => data.events.filter(e => e.caseId === id).sort((a,b) => b.occurredAt.localeCompare(a.occurredAt) || b.createdAt - a.createdAt);
  const people = data.cases.map(person => ({person, events:eventsFor(person.id)})).map(item => ({...item, priority:priority(item.events[0])}));
  const card = ({person,priority:p}) => `<a class="card" href="/timeline?case=${encodeURIComponent(person.id)}">${badge(p)}<h3>${escapeText(person.name)}</h3><p>病歷號 ${escapeText(person.medicalNumber)}</p><p>${escapeText(p.reason)}</p></a>`;
  const page = location.pathname;
  if (page === '/timeline') {
    document.querySelector('#title').textContent = '個案時間軸';
    const item = people.find(p => p.person.id === new URLSearchParams(location.search).get('case'));
    if (!item) { content.innerHTML = '<div class="panel">請從<a href="/worklist">清單</a>選擇個案。</div>'; return; }
    const {person:p,events,priority:status} = item;
    const lines = [['病歷號',p.medicalNumber],['生日',`民國 ${p.birthYear} 年 ${p.birthMonth} 月 ${p.birthDay} 日`],['性別',p.sex],['身分證',p.identity],['福利別',p.welfare],['地址',p.address],['疾病',p.diagnoses.join('、')],['服務',p.services.join('、')],['聯絡人',[p.contactName,p.contactPhone].filter(Boolean).join(' · ')],['備註',p.notes]];
    content.innerHTML = `<div class="panel"><a href="/worklist">← 返回清單</a><h2>${escapeText(p.name)}</h2>${badge(status)} <span>${escapeText(status.reason)}</span><p><a href="/#new-event?case=${encodeURIComponent(p.id)}">＋ 新增事件</a></p>${lines.map(([k,v]) => `<p><strong>${escapeText(k)}：</strong>${escapeText(v || '未填寫')}</p>`).join('')}${p.genogram ? `<img class="photo" alt="家系圖" src="${escapeText(p.genogram)}">` : ''}</div><div class="panel"><h2>近期事件</h2>${events.length ? events.map(e => `<article class="record">${badge(priority(e))}<h3>${escapeText(e.occurredAt.replace('T',' '))} · ${escapeText(e.location)}</h3><p>${escapeText(priority(e).reason)}</p><p>紀錄者 ${escapeText(e.author)}（${escapeText(e.role)}） · ${e.urgent === 'yes' ? '急迫' : '非急迫'}</p><p>心跳 ${escapeText(e.pulse || '—')} · 血壓 ${escapeText(e.systolic || '—')}／${escapeText(e.diastolic || '—')} · 血氧 ${escapeText(e.oxygen || '—')} · 血糖 ${escapeText(e.glucose || '—')}</p><p>${escapeText(e.note)}</p>${e.photo ? `<img class="photo" alt="事件照片" src="${escapeText(e.photo)}">` : ''}</article>`).join('') : '<p>尚無事件紀錄。</p>'}</div>`;
  } else if (page === '/board') {
    document.querySelector('#title').textContent = '檢視優先看板';
    content.innerHTML = `<div class="board">${[['red','紅燈 · 優先檢視'],['yellow','黃燈 · 持續觀察'],['green','綠燈 · 例行檢視'],['incomplete','資料不完整 · 待補資料']].map(([status,label]) => `<section class="column"><h2>${label}</h2>${people.filter(p => p.priority.status === status).map(card).join('') || '<p>目前沒有個案</p>'}</section>`).join('')}</div>`;
  } else {
    document.querySelector('#title').textContent = '個案檢視清單';
    const rank = {red:0, yellow:1, green:2, incomplete:3};
    people.sort((a,b) => rank[a.priority.status] - rank[b.priority.status]);
    if (!people.length) { content.innerHTML = '<div class="panel">目前沒有個案。<a href="/#new-case">新增個案</a></div>'; return; }
    content.innerHTML = `<div class="worklist"><section class="worklist-list"><h2>個案清單 <small>優先檢視在前</small></h2>${people.map((item,index) => `<a class="worklist-row" data-index="${index}" href="/timeline?case=${encodeURIComponent(item.person.id)}">${badge(item.priority)}<strong>${escapeText(item.person.name)}</strong><span>${escapeText(item.events[0]?.note || item.priority.reason)}</span></a>`).join('')}</section><section class="worklist-detail" aria-label="個案摘要"></section></div>`;
    const detail = content.querySelector('.worklist-detail');
    function showDetail(index) {
      const {person,events,priority:p} = people[index], latest = events[0];
      detail.innerHTML = `<h2>${escapeText(person.name)}</h2><p class="sub">病歷號 ${escapeText(person.medicalNumber)}</p><div class="priority-summary ${p.status}">${badge(p)}<p>${escapeText(p.reason)}</p></div><div class="detail-cards"><section class="panel"><h3>最新事件</h3>${latest ? `<p>${escapeText(latest.occurredAt.replace('T',' '))} · ${escapeText(latest.location)}</p><p>${escapeText(latest.note)}</p><p class="sub">紀錄者 ${escapeText(latest.author)}（${escapeText(latest.role)}）</p>` : '<p>尚無事件紀錄。</p>'}</section><section class="panel"><h3>服務與聯絡人</h3><p>${escapeText(person.services.join('、') || '未填寫服務項目')}</p><p>${escapeText([person.contactName,person.contactPhone].filter(Boolean).join(' · ') || '未填寫聯絡人')}</p></section></div><a href="/timeline?case=${encodeURIComponent(person.id)}">查看完整個案時間軸 →</a>`;
    }
    content.querySelectorAll('.worklist-row').forEach(row => { row.addEventListener('focus', () => showDetail(Number(row.dataset.index))); row.addEventListener('mouseenter', () => showDetail(Number(row.dataset.index))); });
    showDetail(0);
  }
}).catch(() => { content.textContent = '無法讀取資料，請確認伺服器正在執行。'; });
