/* ============================================================
   فهمان — منطق الواجهة
   ============================================================ */

const state = {
  grade: null,
  system: null,
  subject: null,
  image: null,        // dataURL
  text: '',
  mock: null,
  screen: 'setup'
};

const $  = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));

/* ---------------- اختيار الصف ---------------- */
$('#grade-grid').addEventListener('click', e => {
  const btn = e.target.closest('.grade-card');
  if(!btn) return;
  state.grade = btn.dataset.grade;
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
  hint.textContent = state.grade ? 'اختار المادة' : 'اختار الصف كمان';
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

$('#to-question').addEventListener('click', () => {
  const meta = subjectMeta();
  $('#crumbs').innerHTML = `
    <span>${GRADE_NAME[state.grade]}</span>
    <span>${SYSTEM_NAME[state.system]}</span>
    <span>${meta ? meta.name : ''}</span>`;
  go('question');
});
$('#back-to-setup').addEventListener('click', () => go('setup'));
$('#back-to-question').addEventListener('click', () => go('question'));

/* ---------------- الصورة ---------------- */
$('#btn-camera').addEventListener('click', () => $('#input-camera').click());
$('#btn-gallery').addEventListener('click', () => $('#input-gallery').click());
$('#btn-replace').addEventListener('click', () => $('#input-gallery').click());

['#input-camera','#input-gallery'].forEach(sel => {
  $(sel).addEventListener('change', ev => {
    const f = ev.target.files && ev.target.files[0];
    if(!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.image = reader.result;
      $('#preview-img').src = state.image;
      $('#preview').hidden = false;
      $('#photo-card').hidden = true;
      syncSolve();
    };
    reader.readAsDataURL(f);
    ev.target.value = '';
  });
});

$('#btn-remove').addEventListener('click', () => {
  state.image = null;
  $('#preview-img').removeAttribute('src');
  $('#preview').hidden = true;
  $('#photo-card').hidden = false;
  syncSolve();
});

/* ---------------- النص ---------------- */
$('#question-text').addEventListener('input', e => {
  state.text = e.target.value.trim();
  $('#char-count').textContent = e.target.value.length;
  syncSolve();
});

function syncSolve(){
  const ready = !!(state.image || state.text);
  $('#btn-solve').disabled = !ready;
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
    syncSolve();
    ta.focus();
  });
}

/* ---------------- الحل ---------------- */
$('#btn-solve').addEventListener('click', () => {
  state.mock = getMock(state.system, state.subject, state.grade);
  runLoader();
});

function runLoader(){
  const loader = $('#loader');
  loader.hidden = false;
  const steps = $$('.loader__steps li');
  const bar = $('.loader__bar span');
  steps.forEach(s => s.classList.remove('is-on'));
  bar.style.width = '6%';

  const timings = [0, 620, 1250];
  timings.forEach((t,i) => setTimeout(() => {
    steps.forEach((s,idx) => s.classList.toggle('is-on', idx === i));
    bar.style.width = (22 + i*30) + '%';
  }, t));

  setTimeout(() => {
    bar.style.width = '100%';
    setTimeout(() => {
      loader.hidden = true;
      renderAnswer();
      go('answer');
    }, 320);
  }, 1900);
}

/* ---------------- عرض الإجابة ---------------- */
function renderAnswer(){
  const m = state.mock;
  const meta = subjectMeta();
  if(!m){ return; }

  $('#crumbs-answer').innerHTML = `
    <span>${GRADE_NAME[state.grade]}</span>
    <span>${SYSTEM_NAME[state.system]}</span>
    <span>${meta ? meta.name : ''}</span>`;

  // السؤال
  const askedText = state.text || m.q;
  $('#asked-text').textContent = askedText;
  const thumb = $('#asked-thumb');
  if(state.image){ thumb.src = state.image; thumb.hidden = false; }
  else { thumb.removeAttribute('src'); thumb.hidden = true; }

  // فكرة الدرس
  $('#a-idea').innerHTML = m.idea;

  // فهم السؤال
  $('#a-understand').innerHTML = `
    <div class="mini-label">المطلوب</div>
    <p>${m.required}</p>
    <div class="mini-label">المعطيات</div>
    <ul class="uline">${m.given.map(g => `<li>${g}</li>`).join('')}</ul>
    <div class="tag-row">${m.keywords.map(k => `<span class="tag">${k}</span>`).join('')}</div>`;

  // الخطوات
  $('#a-steps').innerHTML = m.steps
    .map(s => `<li><b>${s.t}:</b> ${s.d}</li>`).join('');
  $('#a-final').innerHTML = m.final;

  // الإضافات
  $('#a-simpler').innerHTML = m.simpler;
  $('#extra-simple').hidden = true;

  $('#p-q').textContent = m.practice.q;
  $('#p-hint').textContent = m.practice.hint;
  $('#p-answer').textContent = 'الإجابة: ' + m.practice.answer;
  $('#p-hint').hidden = true;
  $('#p-answer').hidden = true;
  $('#btn-hint').hidden = false;
  $('#extra-practice').hidden = true;

  // إعادة تشغيل الأنيميشن
  $$('.card, .extra').forEach(c => {
    c.style.animation = 'none';
    void c.offsetWidth;
    c.style.animation = '';
  });
}

/* ---------------- أزرار الإجابة ---------------- */
$('#btn-simpler').addEventListener('click', () => {
  const box = $('#extra-simple');
  box.hidden = false;
  box.scrollIntoView({behavior:'smooth', block:'center'});
});

$('#btn-practice').addEventListener('click', () => {
  const box = $('#extra-practice');
  box.hidden = false;
  box.scrollIntoView({behavior:'smooth', block:'center'});
});

$('#btn-hint').addEventListener('click', () => {
  $('#p-hint').hidden = false;
  $('#p-answer').hidden = false;
  $('#btn-hint').hidden = true;
});

$('#btn-new').addEventListener('click', () => {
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

/* ---------------- رابط مباشر للمعاينة (لقطات الشاشة) ---------------- */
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

  const meta = subjectMeta();
  $('#crumbs').innerHTML = `<span>${GRADE_NAME[state.grade]}</span><span>${SYSTEM_NAME[state.system]}</span><span>${meta.name}</span>`;
  $('#crumbs-answer').innerHTML = $('#crumbs').innerHTML;

  if(demo === 'question'){
    const q = p.get('q');
    if(q){
      state.text = q;
      const ta = $('#question-text');
      ta.value = q;
      $('#char-count').textContent = q.length;
      syncSolve();
    }
    go('question');
  } else if(demo === 'answer'){
    state.text = p.get('q') || '';
    state.mock = getMock(state.system, state.subject, state.grade);
    renderAnswer();
    go('answer');
  }
})();

/* ---------------- PWA ---------------- */
if('serviceWorker' in navigator){
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
