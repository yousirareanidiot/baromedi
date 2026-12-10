/* =========================================================
   바로메디 API 모듈
   - 식약처 공공데이터 OpenAPI 호출
   - 응답 형식 차이(대소문자, items 구조)를 흡수해 하나의 형태로 정리
   - 실패 시 예외를 던지고, 화면 쪽에서 내장 데이터로 대체
   ========================================================= */
(function () {
  const CFG = window.BM_CONFIG;
  const KEY_STORE = 'bm_api_key';

  function getKey() {
    if (CFG.API_KEY && CFG.API_KEY.trim()) return CFG.API_KEY.trim();
    try { return (sessionStorage.getItem(KEY_STORE) || '').trim(); } catch (e) { return ''; }
  }
  function setKey(k) {
    try { k ? sessionStorage.setItem(KEY_STORE, k.trim()) : sessionStorage.removeItem(KEY_STORE); } catch (e) {}
  }
  function useProxy() { return !!(CFG.PROXY_URL && CFG.PROXY_URL.trim()); }
  function hasKey() { return useProxy() || !!getKey(); }

  /* 대소문자 무관 필드 읽기: pick(obj, 'ITEM_NAME', 'itemName') */
  function pick(obj, ...names) {
    if (!obj) return '';
    for (const n of names) {
      if (obj[n] != null && obj[n] !== '') return obj[n];
      const low = n.toLowerCase();
      for (const k of Object.keys(obj)) {
        if (k.toLowerCase() === low && obj[k] != null && obj[k] !== '') return obj[k];
      }
    }
    return '';
  }

  /* data.go.kr 응답에서 item 배열 꺼내기 */
  function extractItems(json) {
    const body = json && (json.body || (json.response && json.response.body));
    if (!body) return [];
    let items = body.items;
    if (!items) return [];
    if (Array.isArray(items)) return items.map(x => x.item || x);
    if (items.item) return Array.isArray(items.item) ? items.item : [items.item];
    return [];
  }

  /* op: config.ENDPOINTS의 이름 (permitList, easyDrug, durCombo …) */
  async function call(op, params = {}) {
    const q = new URLSearchParams({ type: 'json', pageNo: '1', numOfRows: '20', ...params });
    let full;
    if (useProxy()) {
      // 중계 서버(Worker)가 키를 붙여서 식약처로 전달 — 브라우저에는 키가 없음
      full = `${CFG.PROXY_URL.replace(/\/$/, '')}?op=${encodeURIComponent(op)}&${q.toString()}`;
    } else {
      const key = getKey();
      if (!key) throw new Error('NO_KEY');
      // 인증키는 Decoding 키를 받아 직접 인코딩해서 붙인다 (이중 인코딩 방지)
      full = `${CFG.ENDPOINTS[op]}?serviceKey=${encodeURIComponent(key)}&${q.toString()}`;
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), CFG.TIMEOUT_MS);
    let res, text;
    try {
      res = await fetch(full, { signal: ctrl.signal });
      text = await res.text();
    } catch (e) {
      throw new Error(e.name === 'AbortError' ? 'TIMEOUT' : 'NETWORK_OR_CORS');
    } finally {
      clearTimeout(timer);
    }
    if (!res.ok) throw new Error(res.status === 403 ? 'PROXY_FORBIDDEN' : 'HTTP_' + res.status);
    const t = text.trim();
    if (t.startsWith('<')) {
      // 인증 오류 등은 XML로 돌아온다
      const m = t.match(/<returnAuthMsg>([^<]+)<\/returnAuthMsg>/) || t.match(/<resultMsg>([^<]+)<\/resultMsg>/);
      throw new Error(m ? m[1] : 'XML_RESPONSE');
    }
    let json;
    try { json = JSON.parse(t); } catch (e) { throw new Error('PARSE_ERROR'); }
    const header = json.header || (json.response && json.response.header);
    if (header && header.resultCode && !['00', '0', '200'].includes(String(header.resultCode))) {
      throw new Error(header.resultMsg || ('RESULT_' + header.resultCode));
    }
    return extractItems(json);
  }

  /* ---- 허가정보 문서(XML 문자열) → 읽기 쉬운 텍스트 ---- */
  function docToText(doc) {
    if (!doc) return '';
    const s = String(doc);
    if (!s.trim().startsWith('<')) return s;
    try {
      const xml = new DOMParser().parseFromString(s, 'text/xml');
      const out = [];
      xml.querySelectorAll('ARTICLE').forEach(a => {
        const title = a.getAttribute('title');
        if (title && title.trim()) out.push('■ ' + title.trim());
        a.querySelectorAll('PARAGRAPH').forEach(p => {
          const tx = decodeEntities(decodeEntities(p.textContent)).replace(/<\/?(b|i|u|s|sub|sup|br|p|span|font|strong|em|table|tr|td|th|tbody|thead)\b[^>]*>/gi, ' ').replace(/\s+/g, ' ').trim();
          if (tx) out.push(tx);
        });
      });
      if (out.length) return out.join('\n');
      return xml.documentElement.textContent.replace(/\s+/g, ' ').trim();
    } catch (e) {
      return s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    }
  }

  /* 식약처 원문에 이중으로 인코딩된 문자(&lt;성인&gt; 등)를 되돌림. 화면 출력 시에는 다시 이스케이프됨 */
  function decodeEntities(s) {
    return String(s || '').replace(/&(lt|gt|amp|quot|#39|nbsp);/g, (m, k) => ({ lt: '<', gt: '>', amp: '&', quot: '"', '#39': "'", nbsp: ' ' }[k]));
  }

  function stripHtml(s) { return String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }

  /* 성분 문자열에서 한글 성분명 추출: "[M040702]암로디핀베실산염|..." 등 다양한 형식 대응 */
  function parseIngredients(str) {
    if (!str) return [];
    return String(str).split(/[|,;/]/)
      .map(x => x.replace(/\[[^\]]*\]/g, '').replace(/\([^)]*\)/g, '').trim())
      .filter(Boolean)
      .slice(0, 6);
  }

  function normType(v) {
    const s = String(v || '');
    if (s.includes('전문')) return '전문';
    if (s.includes('일반')) return '일반';
    return '';
  }

  /* ---- 검색 ---- */
  async function searchPermit(name) {
    const items = await call('permitList', { item_name: name, numOfRows: '20' });
    return items.map(it => ({
      id: 'P' + pick(it, 'ITEM_SEQ', 'itemSeq'),
      source: 'api',
      itemSeq: String(pick(it, 'ITEM_SEQ', 'itemSeq')),
      name: pick(it, 'ITEM_NAME', 'itemName'),
      company: pick(it, 'ENTP_NAME', 'entpName'),
      type: normType(pick(it, 'SPCLTY_PBLC', 'ETC_OTC_CODE', 'ETC_OTC_NAME')),
      ingredients: parseIngredients(pick(it, 'ITEM_INGR_NAME', 'MAIN_ITEM_INGR', 'MAIN_INGR')),
      image: pick(it, 'BIG_PRDT_IMG_URL', 'ITEM_IMAGE'),
      productType: String(pick(it, 'PRDUCT_TYPE')).replace(/\[[^\]]*\]/g, '').trim()
    })).filter(d => d.itemSeq && d.name);
  }

  async function searchEasy(name) {
    const items = await call('easyDrug', { itemName: name, numOfRows: '20' });
    return items.map(it => ({
      id: 'P' + pick(it, 'itemSeq'),
      source: 'api',
      api: 'easy',
      itemSeq: String(pick(it, 'itemSeq')),
      name: pick(it, 'itemName'),
      company: pick(it, 'entpName'),
      type: '일반',
      ingredients: [],
      image: pick(it, 'itemImage'),
      texts: {
        efficacy: stripHtml(pick(it, 'efcyQesitm')),
        usage: stripHtml(pick(it, 'useMethodQesitm')),
        warning: stripHtml(pick(it, 'atpnWarnQesitm')),
        caution: stripHtml(pick(it, 'atpnQesitm')),
        interaction: stripHtml(pick(it, 'intrcQesitm')),
        sideEffect: stripHtml(pick(it, 'seQesitm')),
        storage: stripHtml(pick(it, 'depositMethodQesitm'))
      }
    })).filter(d => d.itemSeq && d.name);
  }

  async function getPermitDetail(itemSeq) {
    const items = await call('permitDetail', { item_seq: itemSeq, numOfRows: '1' });
    const it = items[0];
    if (!it) return null;
    return {
      itemSeq: String(pick(it, 'ITEM_SEQ', 'itemSeq')),
      name: pick(it, 'ITEM_NAME'),
      company: pick(it, 'ENTP_NAME'),
      type: normType(pick(it, 'ETC_OTC_CODE', 'SPCLTY_PBLC')),
      ingredients: parseIngredients(pick(it, 'MAIN_ITEM_INGR', 'ITEM_INGR_NAME', 'MATERIAL_NAME')),
      chart: pick(it, 'CHART'),
      storage: pick(it, 'STORAGE_METHOD'),
      texts: {
        efficacy: docToText(pick(it, 'EE_DOC_DATA')),
        usage: docToText(pick(it, 'UD_DOC_DATA')),
        caution: docToText(pick(it, 'NB_DOC_DATA'))
      }
    };
  }

  /* ---- DUR ---- */
  async function dur(kind, { itemSeq, itemName } = {}) {
    const params = {};
    if (itemSeq) params.itemSeq = itemSeq; else if (itemName) params.itemName = itemName;
    // 병용금기는 한 제품에 수백 건이 있을 수 있어 최대 5페이지(500건)까지 이어서 조회
    const items = [];
    for (let page = 1; page <= 5; page++) {
      const rows = await call(kind, { ...params, numOfRows: '100', pageNo: String(page) });
      items.push(...rows);
      if (rows.length < 100) break;
    }
    return items.map(it => ({
      itemSeq: String(pick(it, 'ITEM_SEQ')),
      itemName: pick(it, 'ITEM_NAME'),
      ingr: pick(it, 'INGR_KOR_NAME', 'INGR_NAME'),
      mixItemSeq: String(pick(it, 'MIXTURE_ITEM_SEQ')),
      mixItemName: pick(it, 'MIXTURE_ITEM_NAME'),
      mixIngr: pick(it, 'MIXTURE_INGR_KOR_NAME'),
      content: pick(it, 'PROHBT_CONTENT', 'REMARK'),
      typeName: pick(it, 'TYPE_NAME', 'DUR_TYPE'),
      ageBase: pick(it, 'AGE_BASE', 'PROHBT_AGE')
    }));
  }

  function errorMessage(e) {
    const m = String(e && e.message || e);
    if (m === 'NO_KEY') return 'API 키가 설정되지 않았어요.';
    if (m === 'TIMEOUT') return '응답 시간이 초과됐어요.';
    if (m === 'PROXY_FORBIDDEN') return '중계 서버가 요청을 거부했어요. Worker의 ORIGIN 주소를 확인하세요.';
    if (m === 'NETWORK_OR_CORS') return '네트워크 또는 브라우저 보안(CORS) 문제로 연결하지 못했어요.';
    if (m.includes('SERVICE_KEY_IS_NOT_REGISTERED')) return '등록되지 않은 키예요. 활용 신청 승인 후 1~2시간 뒤 다시 시도하세요.';
    return m;
  }

  window.BM_API = { getKey, setKey, hasKey, useProxy, call, searchPermit, searchEasy, getPermitDetail, dur, errorMessage, docToText, pick };
})();
