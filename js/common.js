/* =========================================================
   바로메디 공통 모듈
   - 헤더/푸터 삽입, 복용 체크 목록(장바구니), 내 정보
   - 통합 검색(내장 데이터 + 식약처 API)
   - 식전/식후·주의 음식 자동 분석
   ========================================================= */
(function () {
  const API = window.BM_API;
  const DRUGS = window.BM_DRUGS;
  const FOODS = window.BM_FOODS;

  /* ---------- 유틸 ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s || '').toLowerCase().replace(/\s+/g, '').replace(/(정|캡슐|밀리그램|밀리그람|mg)$/g, '');
  const param = k => new URLSearchParams(location.search).get(k);
  const store = {
    get(k, d) { try { const v = sessionStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- 레이아웃 ---------- */
  const LOGO = `<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#1557C0"/><g transform="rotate(-40 20 20)"><rect x="8" y="14" width="24" height="12" rx="6" fill="#fff"/><rect x="20" y="14" width="12" height="12" rx="6" fill="#7FD9C9"/><rect x="20" y="14" width="6" height="12" fill="#7FD9C9"/></g></svg>`;

  function renderLayout(active) {
    const nav = [
      ['index.html', '약 검색', 'home'],
      ['check.html', '함께 복용 체크', 'check'],
      ['food.html', '주의 음식 가이드', 'food'],
      ['about.html', '서비스 안내', 'about']
    ];
    const header = document.createElement('header');
    header.className = 'site-header';
    header.innerHTML = `
      <a class="skip-link" href="#main">본문 바로가기</a>
      <div class="container header-inner">
        <a class="logo" href="index.html" aria-label="바로메디 홈">${LOGO}<span>바로메디<small>내 약, 바로 알기</small></span></a>
        <button class="menu-btn" aria-expanded="false" aria-controls="gnb">메뉴</button>
        <nav class="nav" id="gnb" aria-label="주 메뉴">
          ${nav.map(([href, label, key]) => `<a href="${href}" class="${key === active ? 'active' : ''}" ${key === active ? 'aria-current="page"' : ''}>${label}${key === 'check' ? ' <span class="cart-count" data-cart-count>0</span>' : ''}</a>`).join('')}
        </nav>
      </div>`;
    document.body.prepend(header);
    const btn = header.querySelector('.menu-btn');
    const navEl = header.querySelector('.nav');
    btn.addEventListener('click', () => {
      const open = navEl.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });

    const footer = document.createElement('footer');
    footer.className = 'site-footer';
    const on = API.hasKey();
    footer.innerHTML = `
      <div class="container footer-grid">
        <div>
          <div class="logo" style="color:#fff">${LOGO}<span>바로메디</span></div>
          <div class="footer-disclaimer">
            ⚕️ 바로메디의 정보는 <strong>참고용</strong>이며 진단이나 처방을 대신하지 않아요.
            약은 반드시 <strong>처방전·약봉투·의사·약사의 지시</strong>를 우선해서 복용하세요.
          </div>
        </div>
        <div>
          <p><span class="api-status ${on ? 'on' : ''}"><span class="dot"></span>${API.useProxy() ? '식약처 공공데이터 실시간 연결 (중계 서버)' : on ? '식약처 공공데이터 실시간 연결 (키 입력)' : '내장 샘플 데이터 모드'}</span></p>
          <p>데이터 출처: 식품의약품안전처 의약품 제품 허가정보 · 의약품개요정보(e약은요) · 의약품안전사용서비스(DUR) 품목정보 (공공데이터포털)</p>
          <p><a href="about.html">서비스 안내</a> · <a href="api-test.html">API 연결 테스트</a></p>
          <p style="margin:0;opacity:.7">© 2026 바로메디 · 웹사이트기획및구축 기말 프로젝트</p>
        </div>
      </div>`;
    document.body.append(footer);

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.append(toast);

    updateCartCount();
  }

  let toastTimer;
  function toast(html) {
    const t = document.querySelector('.toast');
    if (!t) return;
    t.innerHTML = html;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  /* ---------- 복용 체크 목록 ---------- */
  const CART = 'bm_cart';
  const cart = {
    list() { return store.get(CART, []); },
    has(id) { return this.list().some(x => x.id === id); },
    add(d) {
      const l = this.list();
      if (l.some(x => x.id === d.id)) return false;
      l.push({ id: d.id, name: d.name, source: d.source || 'local', itemSeq: d.itemSeq || '', type: d.type || '', ingredients: d.ingredients || [] });
      store.set(CART, l); updateCartCount(); return true;
    },
    remove(id) { store.set(CART, this.list().filter(x => x.id !== id)); updateCartCount(); },
    clear() { store.set(CART, []); updateCartCount(); }
  };
  function updateCartCount() {
    const n = cart.list().length;
    document.querySelectorAll('[data-cart-count]').forEach(el => { el.textContent = n; el.dataset.zero = n === 0; });
  }

  /* 담기 버튼 공통 처리 */
  function bindAddButtons(root, lookup) {
    root.querySelectorAll('[data-add]').forEach(btn => {
      const id = btn.dataset.add;
      if (cart.has(id)) setAdded(btn);
      btn.addEventListener('click', () => {
        const d = lookup(id);
        if (!d) return;
        if (cart.has(id)) { toast(`이미 담겨 있어요. <a href="check.html">함께 복용 체크 보기 →</a>`); return; }
        cart.add(d); setAdded(btn);
        toast(`<b>${esc(d.name)}</b> 담았어요. <a href="check.html">함께 복용 체크 →</a>`);
      });
    });
  }
  function setAdded(btn) { btn.classList.add('added'); btn.textContent = '✓ 담김'; }

  /* ---------- 내 정보 ---------- */
  const profile = {
    get() { return store.get('bm_profile', { age: '', pregnant: false }); },
    set(p) { store.set('bm_profile', p); },
    isElderly(p) { return Number(p.age) >= 65; },
    isChild(p) { return p.age !== '' && Number(p.age) < 19; }
  };

  /* ---------- 검색 ---------- */
  function searchLocal(q) {
    const n = norm(q);
    if (!n) return [];
    return DRUGS.filter(d => {
      const pool = [d.name, d.category, ...d.ingredients, ...(d.aliases || [])].map(norm);
      return pool.some(p => p.includes(n) || (n.length >= 2 && n.includes(p) && p.length >= 2));
    }).map(d => ({ ...d, source: 'local' }));
  }
  function searchCategory(cat) {
    return DRUGS.filter(d => d.category.includes(cat)).map(d => ({ ...d, source: 'local' }));
  }

  /* 통합 검색: 내장 결과 즉시 + API 결과 병합 */
  async function searchAll(q) {
    const local = searchLocal(q);
    const result = { local, api: [], apiError: null };
    if (!API.hasKey()) return result;
    const tasks = await Promise.allSettled([API.searchPermit(q), API.searchEasy(q)]);
    const seen = new Set();
    const merged = [];
    // 허가정보 우선 (처방약 포함), e약은요는 텍스트 보강
    const easyMap = {};
    if (tasks[1].status === 'fulfilled') tasks[1].value.forEach(e => easyMap[e.itemSeq] = e);
    if (tasks[0].status === 'fulfilled') {
      tasks[0].value.forEach(p => {
        if (seen.has(p.itemSeq)) return;
        seen.add(p.itemSeq);
        if (easyMap[p.itemSeq]) p.texts = easyMap[p.itemSeq].texts;
        merged.push(p);
      });
    }
    Object.values(easyMap).forEach(e => { if (!seen.has(e.itemSeq)) { seen.add(e.itemSeq); merged.push(e); } });
    if (tasks[0].status === 'rejected' && tasks[1].status === 'rejected') {
      result.apiError = API.errorMessage(tasks[0].reason);
    }
    result.api = merged;
    // 상세 페이지에서 다시 쓰도록 임시 저장
    try {
      const cache = JSON.parse(sessionStorage.getItem('bm_api_cache') || '{}');
      merged.forEach(m => cache[m.itemSeq] = m);
      sessionStorage.setItem('bm_api_cache', JSON.stringify(cache));
    } catch (e) {}
    return result;
  }
  function apiCache(seq) {
    try { return JSON.parse(sessionStorage.getItem('bm_api_cache') || '{}')[seq] || null; } catch (e) { return null; }
  }

  /* ---------- 자동 분석 ---------- */
  /* 성분으로 내장 데이터와 매칭 (예: 허가정보 '암로디핀베실산염' → 노바스크 요약) */
  function matchLocalByIngredients(ings) {
    const list = (ings || []).map(norm);
    if (!list.length) return null;
    return DRUGS.find(d => [...d.ingredients, ...(d.aliases || [])].some(i => { const ni = norm(i); return ni.length >= 3 && list.some(x => x.includes(ni)); })) || null;
  }
  function matchLocalByName(name) {
    const n = norm(name);
    return DRUGS.find(d => [d.name, ...(d.aliases || [])].some(a => { const na = norm(a); return na.length >= 2 && n.includes(na); })) || null;
  }

  /* 용법 문장에서 식전/식후 추출 */
  function deriveTiming(text) {
    const t = String(text || '').replace(/\s+/g, '');
    if (!t) return null;
    const rules = [
      { code: 'before', re: /(공복|식전|식사전|식사\d+분전|식사\d+시간전|식사최소)/, label: '식전 (공복)' },
      { code: 'with', re: /(식사직전|식사중|식사와함께|식사와동시)/, label: '식사 직전 또는 식사 중' },
      { code: 'after', re: /(식후|식사후|식사직후)/, label: '식후' },
      { code: 'any', re: /(식사와관계없이|식사에관계없이|식사여부와관계없이)/, label: '식사와 관계없이' }
    ];
    for (const r of rules) {
      const m = t.match(r.re);
      if (m) {
        // 근거 문장 찾기
        const sentence = String(text).split(/(?<=[.다요])\s+|\n/).find(s => s.replace(/\s+/g, '').includes(m[1])) || '';
        return { code: r.code, label: r.label, detail: sentence.trim().slice(0, 140), derived: true };
      }
    }
    return null;
  }

  /* 텍스트에서 음식 키워드 찾기 */
  function deriveFoods(texts) {
    const all = Object.values(texts || {}).join(' ');
    if (!all) return [];
    return Object.entries(FOODS)
      .filter(([k, f]) => k !== 'water' && f.keywords.some(w => all.includes(w)))
      .map(([k]) => k);
  }

  /* API 결과 + 내장 요약을 합쳐 화면용 데이터로 */
  function buildFromApi(base, detail) {
    const texts = Object.assign({}, base.texts || {}, detail ? detail.texts : {});
    Object.keys(texts).forEach(k => { if (!texts[k]) delete texts[k]; });
    let ingredients = (detail && detail.ingredients.length ? detail.ingredients : base.ingredients) || [];
    const local = matchLocalByIngredients(ingredients) || matchLocalByName(base.name);
    // 허가 목록은 영문 성분명을 주므로, 매칭된 한글 성분명을 함께 넣어 조합 확인에 쓴다
    if (local) ingredients = Array.from(new Set([...ingredients, ...local.ingredients]));
    const timingFromText = deriveTiming(texts.usage);
    const foodsFromText = deriveFoods(texts);
    const foods = Array.from(new Set([...(local ? local.foods : []), ...foodsFromText]));
    return {
      id: base.id, source: 'api', itemSeq: base.itemSeq,
      name: (detail && detail.name) || base.name,
      company: (detail && detail.company) || base.company,
      type: (detail && detail.type) || base.type,
      ingredients, image: base.image,
      category: local ? local.category : (base.productType || ''),
      efficacy: local ? local.efficacy : '',
      timing: timingFromText || (local ? Object.assign({}, local.timing, { fromLocal: true }) : { code: 'check', label: '처방전·약봉투 지시 확인', detail: '허가 문서에서 식전/식후 표현을 찾지 못했어요.' }),
      foods, foodsFromText,
      sideEffects: local ? local.sideEffects : null,
      notes: local ? local.notes : null,
      profile: local ? local.profile : null,
      drugClass: local ? local.drugClass : '',
      localMatch: local ? local.name : '',
      texts
    };
  }

  function typeBadge(type) {
    if (type === '전문') return '<span class="badge badge-rx">전문의약품</span>';
    if (type === '일반') return '<span class="badge badge-otc">일반의약품</span>';
    return '';
  }
  function sourceBadge(src) {
    return src === 'api' ? '<span class="badge badge-api">식약처 실시간</span>' : '<span class="badge badge-local">바로메디 정리</span>';
  }
  function detailHref(d) {
    return d.source === 'api' ? `drug.html?seq=${encodeURIComponent(d.itemSeq)}` : `drug.html?id=${encodeURIComponent(d.id)}`;
  }

  function resultItemHTML(d) {
    const sub = [d.category, (d.ingredients || []).join(', '), d.company].filter(Boolean).join(' · ');
    return `<div class="result-item fade-in">
      <div class="result-main">
        <div class="result-title"><a href="${detailHref(d)}" style="color:inherit">${esc(d.name)}</a> ${typeBadge(d.type)} ${sourceBadge(d.source)}</div>
        <div class="result-sub">${esc(sub) || '&nbsp;'}</div>
      </div>
      <div class="result-actions">
        <a class="btn btn-outline btn-sm" href="${detailHref(d)}">자세히 보기</a>
        <button class="btn btn-primary btn-sm" data-add="${esc(d.id)}">+ 복용 체크에 담기</button>
      </div>
    </div>`;
  }

  window.BM = {
    esc, norm, param, store, toast, cart, profile, renderLayout, bindAddButtons,
    searchLocal, searchCategory, searchAll, apiCache,
    matchLocalByIngredients, matchLocalByName, deriveTiming, deriveFoods, buildFromApi,
    typeBadge, sourceBadge, detailHref, resultItemHTML
  };
})();
