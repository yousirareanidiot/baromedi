/* =========================================================
   바로메디 API 설정
   - 공공데이터포털(data.go.kr)에서 발급받은 "일반 인증키(Decoding)"를
     API_KEY에 넣거나, api-test.html 화면에서 저장하세요.
   - 키가 없거나 호출이 실패하면 사이트는 자동으로
     내장 샘플 데이터(js/data/*.js)로 동작합니다.
   - 엔드포인트 버전(08, 03 등)이 바뀌면 아래 주소만 고치면 됩니다.
     (data.go.kr 각 API 상세 페이지의 "활용명세"에서 확인)
   ========================================================= */
window.BM_CONFIG = {
  API_KEY: 'cabb5e227fbe2ba661294de73f0a47538bf08c9d5046326331c26f2835e8a486', // 공공데이터포털 일반 인증키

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
