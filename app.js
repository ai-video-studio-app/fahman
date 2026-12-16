/* ============================================================
   فهمان — منطق الواجهة
   المرحلة ٢: الإجابات بتيجي من سيرفر FastAPI + Gemini
   ============================================================ */

/* عنوان السيرفر — يتغيّر في مكان واحد بس */
const API_BASE = 'https://fahman-api.onrender.com';
const APP_VERSION = '3.0.0';
const HISTORY_KEY = 'fahman.history.v1';
const HISTORY_MAX = 15;

const state = {
  grade: null,
  system: null,
  subject: null,
  imageFile: null,     // ملف الصورة الأصلي (بيتبعت للسيرفر)
  image: null,         // dataURL للمعاينة
  text: '',
  answer: null,        // آخر إجابة من السيرفر
  screen: 'setup',
  busy: false
};

const $  = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));

/* ---------------- اختيار الصف ---------------- */
$('#grade-grid').addEventListener('click', e => {
  const btn = e.target.closest('.grade-card');
  if(!btn) return;
  state.grade = btn.dataset.grade;
  warmUp();
  $$('.grade-card').forEach(b => {
    const on = b === btn;
    b.classList.toggle('is-selected', on);
    b.setAttribute('aria-checked', on ? 'true' : 'false');
  });
  syncSetup();
});

/* ---------------- اختيار النظام ---------------- */
$('#system-seg').addEventListener('click', e => {
  const btn = e.target.closest('.segmented__btn');
  if(!btn) return;
  state.system = btn.dataset.system;
  warmUp();
  $$('.segmented__btn').forEach(b => {
    const on = b === btn;
    b.classList.toggle('is-selected', on);
    b.setAttribute('aria-checked', on ? 'true' : 'false');
  });
  state.subject = null;
  renderSubjects();
  syncSetup();
});

/* ---------------- المواد ---------------- */
function renderSubjects(){
  const grid = $('#subject-grid');
  const hint = $('#subject-hint');
  grid.innerHTML = '';
  if(!state.system){
    grid.classList.add('is-locked');
    hint.textContent = 'اختار الصف والنظام الأول';
    return;
  }
  grid.classList.remove('is-locked');
  hint.textContent = state.grade ? '٦ مواد متاحة' : 'اختار الصف كمان';
  SUBJECTS[state.system].forEach(s => {
    const b = document.createElement('button');
    b.className = 'subject';
    b.dataset.subject = s.id;
    b.setAttribute('role','radio');
    b.setAttribute('aria-checked','false');
    b.innerHTML = `
      <span class="subject__icon" aria-hidden="true"><svg class="ic"><use href="#${s.icon}"/></svg></span>
      <span>
        <span class="subject__name">${s.name}</span>
        <span class="subject__sub">${s.sub}</span>
      </span>`;
    grid.appendChild(b);
  });
}

$('#subject-grid').addEventListener('click', e => {
  const btn = e.target.closest('.subject');
  if(!btn) return;
  state.subject = btn.dataset.subject;
  warmUp();
  $$('.subject').forEach(b => {
    const on = b === btn;
    b.classList.toggle('is-selected', on);
    b.setAttribute('aria-checked', on ? 'true' : 'false');
  });
  syncSetup();
});

/* ---------------- تفعيل زر التالي ---------------- */
function syncSetup(){
  const ready = !!(state.grade && state.system && state.subject);
  const btn = $('#to-question');
  btn.disabled = !ready;
  $('.dock__note', btn.parentElement).textContent = ready
    ? 'جاهز للإجابة في أي مادة، من صورة أو من نص.'
    : 'اختار الصف والنظام والمادة الأول.';
}

/* ---------------- التنقل ---------------- */
function go(screen){
  state.screen = screen;
  $$('.screen').forEach(s => s.classList.toggle('is-active', s.dataset.screen === screen));
  window.scrollTo({top:0, behavior:'instant'});
}

function subjectMeta(){
  if(!state.system || !state.subject) return null;
  return SUBJECTS[state.system].find(s => s.id === state.subject) || null;
}

function crumbsHTML(){
  const meta = subjectMeta();
  return `<span>${GRADE_NAME[state.grade]}</span>
    <span>${SYSTEM_NAME[state.system]}</span>
    <span>${meta ? meta.name : ''}</span>`;
}

$('#to-question').addEventListener('click', () => {
  $('#crumbs').innerHTML = crumbsHTML();
  hideError();
  go('question');
});
$('#back-to-setup').addEventListener('click', () => go('setup'));
$('#back-to-question').addEventListener('click', () => {
  // رجوع من الإجابة = سؤال جديد، عشان الكتابة ما تتراكمش
  state.imageFile = null; state.image = null; state.imageThumb = null;
  state.uploadBlob = null; state.text = '';
  const ta = $('#question-text');
  if(ta) ta.value = '';
  const cc = $('#char-count'); if(cc) cc.textContent = '0';
  const pi = $('#preview-img'); if(pi) pi.removeAttribute('src');
  const pv = $('#preview'); if(pv) pv.hidden = true;
  const pc = $('#photo-card'); if(pc) pc.hidden = false;
  hideError(); syncSolve();
  go('question');
});

/* ---------------- الصورة ---------------- */
$('#btn-camera').addEventListener('click', () => $('#input-camera').click());
$('#btn-gallery').addEventListener('click', () => $('#input-gallery').click());
$('#btn-replace').addEventListener('click', () => $('#input-gallery').click());

['#input-camera','#input-gallery'].forEach(sel => {
  $(sel).addEventListener('change', ev => {
    const f = ev.target.files && ev.target.files[0];
    if(!f) return;
    state.imageFile = f;
    state.uploadBlob = null;
    state.imageThumb = null;
    // ضغط في الخلفية قبل الرفع
    compressImage(f, 1280, 0.8).then(b => { state.uploadBlob = b; });
    thumbFromFile(f, 260).then(t => { state.imageThumb = t; });
    const reader = new FileReader();
    reader.onload = () => {
      state.image = reader.result;
      $('#preview-img').src = state.image;
      $('#preview').hidden = false;
      $('#photo-card').hidden = true;
      hideError();
      syncSolve();
    };
    reader.readAsDataURL(f);
    ev.target.value = '';
  });
});

$('#btn-remove').addEventListener('click', () => {
  state.image = null;
  state.imageFile = null;
  $('#preview-img').removeAttribute('src');
  $('#preview').hidden = true;
  $('#photo-card').hidden = false;
  syncSolve();
});

/* ---------------- ضغط الصور في المتصفح ---------------- */
function compressImage(file, maxSide, quality){
  maxSide = maxSide || 1280; quality = quality || 0.8;
  return new Promise(resolve => {
    let url;
    try{ url = URL.createObjectURL(file); }catch(e){ return resolve(file); }
    const img = new Image();
    img.onload = () => {
      try{
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        c.toBlob(b => {
          URL.revokeObjectURL(url);
          resolve(b || file);
        }, 'image/jpeg', quality);
      }catch(e){ URL.revokeObjectURL(url); resolve(file); }
    };
    // صور HEIC اللي المتصفح مش قادر يفتحها: بنبعت الأصل والسيرفر بيتصرف
    img.onerror = () => { URL.revokeObjectURL(url); resolve(file); };
    img.src = url;
  });
}

function thumbFromFile(file, side){
  side = side || 260;
  return new Promise(resolve => {
    let url;
    try{ url = URL.createObjectURL(file); }catch(e){ return resolve(null); }
    const img = new Image();
    img.onload = () => {
      try{
        const scale = Math.min(1, side / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width*scale); c.height = Math.round(img.height*scale);
        c.getContext('2d').drawImage(img,0,0,c.width,c.height);
        const d = c.toDataURL('image/jpeg', 0.6);
        URL.revokeObjectURL(url); resolve(d);
      }catch(e){ URL.revokeObjectURL(url); resolve(null); }
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
    img.src = url;
  });
}

/* ---------------- النص ---------------- */
$('#question-text').addEventListener('input', e => {
  state.text = e.target.value.trim();
  $('#char-count').textContent = e.target.value.length;
  hideError();
  syncSolve();
});

function syncSolve(){
  const ready = !!(state.imageFile || state.text);
  $('#btn-solve').disabled = !ready || state.busy;
  $('#solve-note').textContent = ready
    ? 'هنجهزلك الشرح في ثواني.'
    : 'صوّر السؤال أو اكتبه الأول';
}

/* ---------------- أمثلة سريعة ---------------- */
const exWrap = $('#examples');
if(exWrap){
  exWrap.addEventListener('click', e => {
    const b = e.target.closest('.example');
    if(!b) return;
    const ta = $('#question-text');
    ta.value = b.dataset.example;
    state.text = b.dataset.example;
    $('#char-count').textContent = ta.value.length;
    hideError();
    syncSolve();
    ta.focus();
  });
}

/* ---------------- الأخطاء ---------------- */
function showError(msg){
  const box = $('#error-box');
  if(!box) return;
  $('#error-text').textContent = msg;
  box.hidden = false;
  box.scrollIntoView({behavior:'smooth', block:'center'});
}
function hideError(){
  const box = $('#error-box');
  if(box) box.hidden = true;
}

/* ---------------- التحميل ---------------- */
let loaderTimers = [];
function showLoader(title){
  const loader = $('#loader');
  $('.loader__title').textContent = title || 'بفهم سؤالك…';
  loader.hidden = false;
  const steps = $$('.loader__steps li');
  const bar = $('.loader__bar span');
  steps.forEach(s => s.classList.remove('is-on'));
  bar.style.width = '6%';
  loaderTimers.forEach(clearTimeout);
  loaderTimers = [0, 900, 2400].map((t,i) => setTimeout(() => {
    steps.forEach((s,idx) => s.classList.toggle('is-on', idx === i));
    bar.style.width = (24 + i*26) + '%';
  }, t));
  setTimeout(() => { bar.style.width = '88%'; }, 5200);
  setTimeout(() => {
    const t = $('.loader__title');
    if(t) t.textContent = 'فهمان يجهّز السبورة… لحظات وتظهر الإجابة';
  }, 6000);
}
function hideLoader(){
  loaderTimers.forEach(clearTimeout);
  $('#loader').hidden = true;
}

/* ---------------- الاتصال بالسيرفر ---------------- */
async function requestAnswer(mode){
  const fd = new FormData();
  if(state.imageFile){
    const blob = state.uploadBlob || state.imageFile;
    const name = (state.imageFile.name || 'question.jpg').replace(/\.[^.]+$/, '') + '.jpg';
    fd.append('image', blob, name);
  }
  if(state.text) fd.append('question_text', state.text);
  fd.append('grade', state.grade);
  fd.append('track', state.system);
  fd.append('subject', state.subject);
  fd.append('mode', mode || 'normal');

  let res = null, lastErr = null;
  // ٣ محاولات: لو السيرفر لسه بيصحى بيرجّع 502/503 أو بيرفض الاتصال
  for(let attempt = 0; attempt < 3; attempt++){
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 80000);
    try{
      const r = await fetch(API_BASE + '/api/solve', {method:'POST', body:fd, signal:ctrl.signal});
      clearTimeout(timer);
      if([502,503,504].includes(r.status) && attempt < 2){
        lastErr = r;
        await new Promise(x => setTimeout(x, 2500));
        continue;
      }
      res = r;
      break;
    }catch(err){
      clearTimeout(timer);
      lastErr = err;
      if(attempt < 2){ await new Promise(x => setTimeout(x, 2500)); continue; }
      throw new Error('مش قادر أوصل للسيرفر. اتأكد إن النت شغال وجرّب تاني.');
    }
  }
  if(!res){
    throw new Error('فهمان لسه بيصحى. استنى ثانية وجرّب تاني.');
  }

  if(!res.ok){
    let msg = 'حصلت مشكلة في السيرفر. جرّب تاني بعد شوية.';
    try{
      const j = await res.json();
      if(j.error) msg = j.error;
      else if(j.detail) msg = typeof j.detail === 'string' ? j.detail : msg;
    }catch(e){}
    throw new Error(msg);
  }
  return await res.json();
}

/* ---------------- الحل ---------------- */
$('#btn-solve').addEventListener('click', async () => {
  if(state.busy) return;
  state.busy = true;
  syncSolve();
  hideError();
  showLoader('بفهم سؤالك…');
  try{
    const data = await requestAnswer('normal');
    state.answer = data;
    hideLoader();
    renderAnswer(data);
    go('answer');
    pushHistory({
      ts: Date.now(),
      when: new Date().toLocaleString('ar-EG', {day:'numeric', month:'short', hour:'2-digit', minute:'2-digit'}),
      grade: state.grade, system: state.system, subject: state.subject,
      q: state.text || '',
      thumb: state.imageThumb || null,
      answer: data
    });
  }catch(err){
    hideLoader();
    showError(err.message || 'حصلت مشكلة. جرّب تاني.');
  }finally{
    state.busy = false;
    syncSolve();
  }
});

/* ---------------- سجل أسئلتي ---------------- */
function loadHistory(){
  try{
    const raw = localStorage.getItem(HISTORY_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  }catch(e){ return []; }
}
function saveHistory(){
  try{ localStorage.setItem(HISTORY_KEY, JSON.stringify(history)); }catch(e){
    // لو الذاكرة اتملّت، نشيل الصور المصغّرة ونحاول تاني
    try{ localStorage.setItem(HISTORY_KEY, JSON.stringify(history.map(h => ({...h, thumb:null})))); }catch(e2){}
  }
}
let history = loadHistory();

function pushHistory(entry){
  history = [entry, ...history].slice(0, HISTORY_MAX);
  saveHistory();
  renderHistory();
}

function subjectLabel(rec){
  const list = SUBJECTS[rec.system] || SUBJECTS.ar;
  const m = list.find(x => x.id === rec.subject);
  return m ? m.name : (rec.subject || '');
}

function renderHistory(){
  const wrap = $('#history-list');
  if(!wrap) return;
  if(!history.length){
    wrap.innerHTML = `<div class="empty">
      <div class="empty__art">📚</div>
      <p class="empty__title">لسه مفيش أسئلة محفوظة</p>
      <p class="empty__sub">أول سؤال تشرحه هيتسجل هنا تلقائيًا، وتقدر ترجعله في أي وقت من غير نت.</p>
    </div>`;
    $('#history-count').textContent = '٠';
    return;
  }
  $('#history-count').textContent = String(history.length);
  wrap.innerHTML = history.map((h, i) => `
    <button class="hitem" data-idx="${i}">
      <span class="hitem__top">
        <span class="hitem__sub">${subjectLabel(h)} · ${GRADE_NAME[h.grade] || ''}</span>
        <span class="hitem__when">${h.when || ''}</span>
      </span>
      <span class="hitem__q">${(h.q || 'سؤال مصوّر').slice(0, 120)}</span>
      <span class="hitem__foot">
        ${h.thumb ? `<img class="hitem__thumb" src="${h.thumb}" alt="">` : ''}
        <span class="hitem__open">افتح الإجابة ←</span>
      </span>
    </button>`).join('');
}

$('#history-list') && $('#history-list').addEventListener('click', e => {
  const b = e.target.closest('.hitem');
  if(!b) return;
  const rec = history[Number(b.dataset.idx)];
  if(!rec) return;
  state.grade = rec.grade; state.system = rec.system; state.subject = rec.subject;
  state.text = rec.q || '';
  state.image = rec.thumb || null;
  renderAnswer(rec.answer || {});
  go('answer');
});

$('#open-history').addEventListener('click', () => { renderHistory(); go('history'); });
$('#back-from-history').addEventListener('click', () => go(state.answer ? 'answer' : 'setup'));
$('#clear-history').addEventListener('click', () => {
  if(!history.length) return;
  history = []; saveHistory(); renderHistory();
});

/* ---------------- عرض الإجابة ---------------- */
function renderAnswer(d){
  $('#crumbs-answer').innerHTML = crumbsHTML();

  const askedText = state.text || (d.question_text || '');
  $('#asked-text').textContent = askedText || 'السؤال المصوّر';
  const thumb = $('#asked-thumb');
  if(state.image){ thumb.src = state.image; thumb.hidden = false; }
  else { thumb.removeAttribute('src'); thumb.hidden = true; }

  $('#a-idea').innerHTML = d.lesson_idea || '';

  const b = d.question_breakdown || {};
  $('#a-understand').innerHTML = `
    ${b.required ? `<div class="mini-label">المطلوب</div><p>${b.required}</p>` : ''}
    ${(b.given && b.given.length) ? `<div class="mini-label">المعطيات</div>
      <ul class="uline">${b.given.map(g => `<li>${g}</li>`).join('')}</ul>` : ''}
    ${(b.keywords && b.keywords.length) ? `<div class="tag-row">${b.keywords.map(k => `<span class="tag">${k}</span>`).join('')}</div>` : ''}`;

  $('#a-steps').innerHTML = (d.solution_steps || [])
    .map(s => `<li><b>${s.title}:</b> ${s.detail}</li>`).join('');
  $('#a-final').innerHTML = d.final_answer || '';

  const enc = $('#a-encourage');
  if(enc) enc.textContent = d.encouragement || '';

  // تنظيف الإضافات
  $('#extra-simple').hidden = true;
  $('#extra-practice').hidden = true;

  const pq = d.practice_question || null;
  if(pq && pq.question){
    $('#p-q').textContent = pq.question;
    $('#p-hint').textContent = pq.hint || '';
    $('#p-answer').textContent = pq.answer ? 'الإجابة: ' + pq.answer : '';
    $('#p-hint').hidden = true;
    $('#p-answer').hidden = true;
    $('#btn-hint').hidden = false;
    $('#extra-practice').hidden = true;
  }

  $$('.card, .extra').forEach(c => {
    c.style.animation = 'none';
    void c.offsetWidth;
    c.style.animation = '';
  });
}

/* ---------------- أزرار الإجابة ---------------- */
$('#btn-simpler').addEventListener('click', async () => {
  const box = $('#extra-simple');
  if(!box.hidden){ box.scrollIntoView({behavior:'smooth', block:'center'}); return; }
  showLoader('بجهّز شرح أبسط…');
  try{
    const d = await requestAnswer('simpler');
    $('#a-simpler').innerHTML = `
      <p>${d.lesson_idea || ''}</p>
      ${(d.solution_steps || []).length ? `<ol class="steps">${d.solution_steps
        .map(s => `<li><b>${s.title}:</b> ${s.detail}</li>`).join('')}</ol>` : ''}
      ${d.final_answer ? `<p class="answer-text">الإجابة: ${d.final_answer}</p>` : ''}`;
    hideLoader();
    box.hidden = false;
    box.scrollIntoView({behavior:'smooth', block:'center'});
  }catch(err){
    hideLoader();
    showError(err.message || 'حصلت مشكلة. جرّب تاني.');
  }
});

$('#btn-practice').addEventListener('click', async () => {
  const box = $('#extra-practice');
  if(!box.hidden){ box.scrollIntoView({behavior:'smooth', block:'center'}); return; }
  showLoader('بجهّز سؤال للتدريب…');
  try{
    const d = await requestAnswer('similar_question');
    const pq = d.practice_question || {};
    $('#p-q').textContent = pq.question || d.final_answer || '';
    $('#p-hint').textContent = pq.hint || '';
    $('#p-answer').textContent = pq.answer ? 'الإجابة: ' + pq.answer : '';
    $('#p-hint').hidden = true;
    $('#p-answer').hidden = true;
    $('#btn-hint').hidden = false;
    hideLoader();
    box.hidden = false;
    box.scrollIntoView({behavior:'smooth', block:'center'});
  }catch(err){
    hideLoader();
    showError(err.message || 'حصلت مشكلة. جرّب تاني.');
  }
});

$('#btn-hint').addEventListener('click', () => {
  $('#p-hint').hidden = false;
  $('#p-answer').hidden = false;
  $('#btn-hint').hidden = true;
});

$('#btn-new').addEventListener('click', () => {
  state.imageFile = null;
  state.image = null;
  state.text = '';
  $('#question-text').value = '';
  $('#char-count').textContent = '0';
  $('#preview-img').removeAttribute('src');
  $('#preview').hidden = true;
  $('#photo-card').hidden = false;
  syncSolve();
  go('question');
});

/* ---------------- روابط معاينة (وضع تجريبي بدون سيرفر) ---------------- */
(function deepLink(){
  const p = new URLSearchParams(location.search);
  const demo = p.get('demo');
  if(!demo) return;
  state.grade = p.get('grade') || '5';
  state.system = p.get('system') || 'ar';
  state.subject = p.get('subject') || 'math';
  $$('.grade-card').forEach(b => b.classList.toggle('is-selected', b.dataset.grade === state.grade));
  $$('.segmented__btn').forEach(b => b.classList.toggle('is-selected', b.dataset.system === state.system));
  renderSubjects();
  $$('.subject').forEach(b => b.classList.toggle('is-selected', b.dataset.subject === state.subject));
  syncSetup();
  $('#crumbs').innerHTML = crumbsHTML();

  if(demo === 'question'){
    const q = p.get('q');
    if(q){
      state.text = q;
      $('#question-text').value = q;
      $('#char-count').textContent = q.length;
      syncSolve();
    }
    go('question');
  } else if(demo === 'answer'){
    const m = getMock(state.system, state.subject, state.grade);
    if(m){ state.answer = fromMock(m); renderAnswer(state.answer); go('answer'); }
  }
})();

/* ---------------- تصحية المحرك (الخطة المجانية بتنام) ---------------- */
let warmedAt = 0;
function warmUp(force){
  const now = Date.now();
  if(!force && now - warmedAt < 20000) return;
  warmedAt = now;
  try{ fetch(API_BASE + '/health', {cache:'no-store'}).catch(()=>{}); }catch(e){}
}
document.addEventListener('DOMContentLoaded', () => setTimeout(() => warmUp(true), 300));
$('#to-question').addEventListener('click', () => warmUp(true));

/* ---------------- إصدار الواجهة ---------------- */
const vEl = $('#app-version');
if(vEl) vEl.textContent = 'الإصدار ' + APP_VERSION;

/* ---------------- PWA ---------------- */
if('serviceWorker' in navigator){
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
