/* =========================================================
   바로메디 API 설정
   - 인증키는 코드·커밋에 남기지 않습니다.
     api-test.html에서 입력하면 sessionStorage에만 보관되고 탭을 닫으면 지워집니다.
   - 키가 없거나 호출이 실패하면 사이트는 자동으로
     내장 샘플 데이터(js/data/*.js)로 동작합니다.
   - 엔드포인트 버전(08, 03 등)이 바뀌면 아래 주소만 고치면 됩니다.
     (data.go.kr 각 API 상세 페이지의 "활용명세"에서 확인)
   ========================================================= */
window.BM_CONFIG = {
  API_KEY: '', // 보안: 키를 코드에 넣지 마세요. api-test.html에서 입력하면 이 탭에서만 사용됩니다.

  // 바로메디 전용 Cloudflare Worker (API 키는 Worker의 Secret에만 저장됨)
  // 비워 두면 api-test.html에서 키를 직접 입력하는 방식으로 동작
  PROXY_URL: 'https://baromedi-api.dnwatt.workers.dev',

  TIMEOUT_MS: 12000,

  ENDPOINTS: {
    // 식약처_의약품 제품 허가정보 (전문·일반의약품 모두)
    permitList:   'https://apis.data.go.kr/1471000/DrugPrdtPrmsnInfoService08/getDrugPrdtPrmsnInq08',
    permitDetail: 'https://apis.data.go.kr/1471000/DrugPrdtPrmsnInfoService08/getDrugPrdtPrmsnDtlInq08',

    // 식약처_의약품개요정보(e약은요) (일반의약품)
    easyDrug: 'https://apis.data.go.kr/1471000/DrbEasyDrugInfoService/getDrbEasyDrugList',

    // 식약처_의약품안전사용서비스(DUR) 품목정보
    durCombo:    'https://apis.data.go.kr/1471000/DURPrdlstInfoService03/getUsjntTabooInfoList03',   // 병용금기
    durElderly:  'https://apis.data.go.kr/1471000/DURPrdlstInfoService03/getOdsnAtentInfoList03',    // 노인주의
    durAge:      'https://apis.data.go.kr/1471000/DURPrdlstInfoService03/getSpcifyAgrdeTabooInfoList03', // 특정연령대금기
    durPregnant: 'https://apis.data.go.kr/1471000/DURPrdlstInfoService03/getPwnmTabooInfoList03'     // 임부금기
  }
};
