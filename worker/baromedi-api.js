// 바로메디 전용 Cloudflare Worker (중계 서버)
// - 식약처 공공데이터 API 키는 Worker의 Secret(DATA_GO_KR_KEY)에만 저장
// - 바로메디 사이트(Origin)에서 온 요청만, 정해 둔 API 7개만 중계
export default {
  async fetch(request, env) {
    const ORIGIN = 'https://yousirareanidiot.github.io';
    const cors = { 'Access-Control-Allow-Origin': ORIGIN };
    const OPS = {
      permitList:   'DrugPrdtPrmsnInfoService08/getDrugPrdtPrmsnInq08',
      permitDetail: 'DrugPrdtPrmsnInfoService08/getDrugPrdtPrmsnDtlInq08',
      easyDrug:     'DrbEasyDrugInfoService/getDrbEasyDrugList',
      durCombo:     'DURPrdlstInfoService03/getUsjntTabooInfoList03',
      durElderly:   'DURPrdlstInfoService03/getOdsnAtentInfoList03',
      durAge:       'DURPrdlstInfoService03/getSpcifyAgrdeTabooInfoList03',
      durPregnant:  'DURPrdlstInfoService03/getPwnmTabooInfoList03'
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (request.headers.get('Origin') !== ORIGIN) return new Response('Forbidden', { status: 403 });

    const url = new URL(request.url);
    const op = OPS[url.searchParams.get('op')];
    if (!op) return new Response('Unknown op', { status: 400, headers: cors });
    url.searchParams.delete('op');

    const target = `https://apis.data.go.kr/1471000/${op}?serviceKey=${encodeURIComponent(env.DATA_GO_KR_KEY)}&${url.searchParams}`;
    const res = await fetch(target);
    return new Response(res.body, {
      status: res.status,
      headers: { ...cors, 'Content-Type': res.headers.get('Content-Type') || 'application/json' }
    });
  }
};
