export function priority(e) {
  if (!e) return {status:'incomplete', title:'資料不完整 · 待補資料', reason:'尚無事件紀錄，請新增事件。'};
  if (e.review === 'yes') return {status:'red', title:'紅燈 · 優先檢視', reason:'已請督導優先檢視。'};
  if (!e.change || !e.review) { const missing = []; if (!e.change) missing.push('是否通報近期變化'); if (!e.review) missing.push('是否請督導優先檢視'); return {status:'incomplete',title:'資料不完整 · 待補資料',reason:'請補填「' + missing.join('」、「') + '」。'}; }
  if (e.change === 'yes') return {status:'yellow', title:'黃燈 · 持續觀察',reason:'已通報近期變化。'};
  return {status:'green',title:'綠燈 · 例行檢視',reason:'未通報近期變化，也未請督導優先檢視。'};
}
