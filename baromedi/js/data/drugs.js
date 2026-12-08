/* =========================================================
   바로메디 내장 샘플 데이터 (대표 만성질환 약 15종)
   - 의약품 허가사항·공개 복약정보를 바탕으로 바로메디가
     환자용 문장으로 요약한 교육·시연용 데이터입니다.
   - 실제 복용은 반드시 처방전·약봉투·의사·약사 지시를 따르세요.
   timing.code: before(식전) / after(식후) / with(식사 직전·중) / any(식사 무관) / check(설명서 확인)
   ========================================================= */
window.BM_DRUGS = [
  {
    id: 'L01', name: '노바스크정', type: '전문', category: '고혈압',
    ingredients: ['암로디핀'], drugClass: 'ccb',
    aliases: ['노바스크', '암로디핀', 'amlodipine'],
    efficacy: '혈관을 넓혀 혈압을 낮추고, 협심증 증상을 줄여요.',
    timing: { code: 'any', label: '식사와 관계없이', detail: '하루 1회, 매일 같은 시간에 복용해요.' },
    foods: ['grapefruit', 'alcohol'],
    sideEffects: {
      common: ['발목·다리 부종', '두통', '얼굴이 화끈거림', '어지러움'],
      serious: ['심한 어지러움이나 실신', '가슴 통증이 더 심해짐']
    },
    profile: {
      elderly: '어지러움으로 넘어질 수 있어 자리에서 천천히 일어나세요. 낮은 용량부터 시작하기도 해요.',
      pregnant: '임신 중 안전성이 확립되지 않았어요. 임신 계획이 있다면 의사와 상의하세요.'
    }
  },
  {
    id: 'L02', name: '코자정', type: '전문', category: '고혈압',
    ingredients: ['로사르탄'], drugClass: 'arb',
    aliases: ['코자', '로사르탄', 'losartan'],
    efficacy: '혈관을 좁히는 호르몬 작용을 막아 혈압을 낮추고 신장을 보호해요.',
    timing: { code: 'any', label: '식사와 관계없이', detail: '하루 1회, 매일 같은 시간에 복용해요.' },
    foods: ['potassium', 'alcohol'],
    sideEffects: {
      common: ['어지러움', '피로감'],
      serious: ['근력 저하·불규칙한 맥박 (고칼륨혈증 의심)', '얼굴·입술·혀 붓기']
    },
    profile: {
      elderly: '어지러움과 신장 기능 변화를 정기 검사로 확인해요.',
      pregnant: '임신 중 복용하면 안 되는 약이에요(태아 위험). 임신을 알게 되면 바로 의사에게 알리세요.'
    }
  },
  {
    id: 'L03', name: '리피토정', type: '전문', category: '고지혈증',
    ingredients: ['아토르바스타틴'], drugClass: 'statin',
    aliases: ['리피토', '아토르바스타틴', 'atorvastatin'],
    efficacy: '간에서 콜레스테롤이 만들어지는 것을 줄여 LDL 콜레스테롤을 낮춰요.',
    timing: { code: 'any', label: '식사와 관계없이', detail: '하루 1회, 매일 같은 시간에 복용해요.' },
    foods: ['grapefruit', 'alcohol'],
    sideEffects: {
      common: ['근육통', '소화불량', '두통'],
      serious: ['원인 모를 심한 근육통·근력 저하·짙은 갈색 소변', '눈이나 피부가 노래짐']
    },
    profile: {
      elderly: '근육 관련 이상반응이 생기기 쉬우니 근육통이 생기면 바로 알리세요.',
      pregnant: '임신 중 복용하면 안 되는 약이에요. 임신 계획이 있다면 미리 의사와 상의하세요.'
    }
  },
  {
    id: 'L04', name: '크레스토정', type: '전문', category: '고지혈증',
    ingredients: ['로수바스타틴'], drugClass: 'statin',
    aliases: ['크레스토', '로수바스타틴', 'rosuvastatin'],
    efficacy: '콜레스테롤 합성을 줄여 LDL 콜레스테롤과 중성지방을 낮춰요.',
    timing: { code: 'any', label: '식사와 관계없이', detail: '하루 1회, 매일 같은 시간에 복용해요.' },
    foods: ['alcohol'],
    sideEffects: {
      common: ['근육통', '두통', '복통'],
      serious: ['원인 모를 심한 근육통·근력 저하·짙은 갈색 소변', '눈이나 피부가 노래짐']
    },
    profile: {
      elderly: '근육통이 생기면 참지 말고 바로 알리세요. 낮은 용량부터 시작하는 경우가 많아요.',
      pregnant: '임신 중 복용하면 안 되는 약이에요. 임신 계획이 있다면 미리 의사와 상의하세요.'
    }
  },
  {
    id: 'L05', name: '다이아벡스정', type: '전문', category: '당뇨',
    ingredients: ['메트포르민'], drugClass: 'biguanide',
    aliases: ['다이아벡스', '메트포르민', 'metformin', '글루코파지'],
    efficacy: '간에서 당이 만들어지는 것을 줄이고 인슐린이 잘 작용하게 해 혈당을 낮춰요.',
    timing: { code: 'after', label: '식사와 함께 또는 식사 직후', detail: '위장 불편감을 줄이기 위해 식사와 함께 복용해요.' },
    foods: ['alcohol'],
    sideEffects: {
      common: ['설사', '메스꺼움', '복부 불편감', '입에서 쇠맛'],
      serious: ['심한 근육통·숨참·극심한 피로·복통 (젖산산증 의심, 응급)']
    },
    notes: ['CT 등 조영제를 쓰는 검사 전에는 이 약을 먹고 있다고 꼭 알리세요.', '오래 복용하면 비타민 B12가 부족해질 수 있어 정기 검사를 받아요.'],
    profile: {
      elderly: '신장 기능에 따라 용량이 달라져요. 정기적으로 신장 기능 검사를 받으세요.',
      pregnant: '임신 중에는 혈당 관리 방법을 바꿀 수 있어요. 임신을 알게 되면 바로 의사와 상의하세요.'
    }
  },
  {
    id: 'L06', name: '아마릴정', type: '전문', category: '당뇨',
    ingredients: ['글리메피리드'], drugClass: 'sulfonylurea',
    aliases: ['아마릴', '글리메피리드', 'glimepiride'],
    efficacy: '췌장에서 인슐린이 더 나오도록 해서 혈당을 낮춰요.',
    timing: { code: 'with', label: '아침 식사 직전 또는 식사 중', detail: '약을 먹고 식사를 거르면 저혈당이 올 수 있어요.' },
    foods: ['alcohol'],
    sideEffects: {
      common: ['저혈당 (식은땀, 손떨림, 어지러움, 심한 공복감)'],
      serious: ['의식이 흐려지는 심한 저혈당 (응급)']
    },
    notes: ['저혈당에 대비해 사탕이나 주스를 가지고 다니세요.'],
    profile: {
      elderly: '저혈당이 더 쉽게, 더 심하게 올 수 있어요. 식사를 거르지 마세요.',
      pregnant: '임신 중 복용하면 안 되는 약이에요. 임신을 알게 되면 바로 의사와 상의하세요.'
    }
  },
  {
    id: 'L07', name: '자누비아정', type: '전문', category: '당뇨',
    ingredients: ['시타글립틴'], drugClass: 'dpp4',
    aliases: ['자누비아', '시타글립틴', 'sitagliptin'],
    efficacy: '식사 후 인슐린 분비를 도와 혈당을 낮춰요.',
    timing: { code: 'any', label: '식사와 관계없이', detail: '하루 1회 복용해요.' },
    foods: ['alcohol'],
    sideEffects: {
      common: ['코막힘·목 아픔', '두통'],
      serious: ['등까지 퍼지는 심한 복통이 계속됨 (췌장염 의심)', '피부에 물집이 생김']
    },
    profile: {
      elderly: '신장 기능에 따라 용량을 조절해요.',
      pregnant: '임신 중 사용 경험이 충분하지 않아요. 의사와 상의하세요.'
    }
  },
  {
    id: 'L08', name: '씬지로이드정', type: '전문', category: '갑상선',
    ingredients: ['레보티록신'], drugClass: 'thyroid',
    aliases: ['씬지로이드', '레보티록신', 'levothyroxine', '씬지록신', '갑상선 호르몬'],
    efficacy: '부족한 갑상선 호르몬을 보충해요.',
    timing: { code: 'before', label: '아침 공복 (식사 30분~1시간 전)', detail: '물과 함께 복용하고, 매일 같은 시간에 먹어요.' },
    foods: ['coffee', 'calciumIron', 'soyFiber'],
    sideEffects: {
      common: ['용량이 맞으면 드물어요. 과량일 때 두근거림, 손떨림, 불면, 체중 감소'],
      serious: ['가슴 통증', '빠르고 불규칙한 맥박']
    },
    profile: {
      elderly: '심장에 부담이 가지 않도록 낮은 용량부터 천천히 올려요.',
      pregnant: '임신 중에도 계속 복용하는 경우가 많고 용량 조절이 필요해요. 임신을 알게 되면 바로 의사에게 알리세요.'
    }
  },
  {
    id: 'L09', name: '와파린정', type: '전문', category: '항응고(혈전 예방)',
    ingredients: ['와파린'], drugClass: 'anticoagulant',
    aliases: ['와파린', '쿠마딘', 'warfarin'],
    efficacy: '혈액이 굳어 혈전이 생기는 것을 막아요.',
    timing: { code: 'any', label: '식사와 관계없이 매일 같은 시간', detail: '정해진 시간에 복용하고, 빠뜨렸다면 다음 날 두 배로 먹지 마세요.' },
    foods: ['vitaminK', 'alcohol', 'herbal'],
    sideEffects: {
      common: ['쉽게 멍이 듦', '잇몸 출혈', '코피'],
      serious: ['붉은 소변이나 검은 변', '피 섞인 기침이나 구토', '갑작스러운 심한 두통']
    },
    notes: ['정기적으로 혈액 응고 검사(INR)를 받아요.', '치과 치료·수술 전에는 꼭 이 약을 먹고 있다고 알리세요.'],
    profile: {
      elderly: '출혈 위험이 더 커요. 넘어지지 않도록 주의하세요.',
      pregnant: '임신 중 복용하면 안 되는 약이에요(태아 위험). 임신 계획이 있다면 미리 의사와 상의하세요.'
    }
  },
  {
    id: 'L10', name: '아스피린프로텍트정', type: '일반', category: '혈전 예방',
    ingredients: ['아스피린'], drugClass: 'antiplatelet',
    aliases: ['아스피린', '아스피린프로텍트', '저용량 아스피린', 'aspirin'],
    efficacy: '혈소판이 뭉치는 것을 막아 심근경색·뇌졸중 재발 위험을 줄여요.',
    timing: { code: 'check', label: '제품 설명서·약사 지시 확인', detail: '장용정은 씹거나 쪼개지 말고 통째로 삼켜요.' },
    foods: ['alcohol', 'herbal'],
    sideEffects: {
      common: ['속쓰림', '소화불량'],
      serious: ['검은 변이나 피를 토함 (위장 출혈)', '숨이 차고 쌕쌕거림 (천식 악화)']
    },
    notes: ['치과 치료·수술 전에는 복용 중이라고 알리세요.'],
    profile: {
      elderly: '위장 출혈 위험이 커요. 속쓰림이 계속되면 알리세요.',
      pregnant: '임신 중에는 반드시 의사와 상의하세요. 특히 임신 후기에는 주의가 필요해요.'
    }
  },
  {
    id: 'L11', name: '플라빅스정', type: '전문', category: '혈전 예방',
    ingredients: ['클로피도그렐'], drugClass: 'antiplatelet',
    aliases: ['플라빅스', '클로피도그렐', 'clopidogrel'],
    efficacy: '혈소판이 뭉치는 것을 막아 혈관이 막히는 것을 예방해요.',
    timing: { code: 'any', label: '식사와 관계없이', detail: '하루 1회, 매일 같은 시간에 복용해요.' },
    foods: ['alcohol', 'herbal'],
    sideEffects: {
      common: ['멍', '가벼운 출혈'],
      serious: ['검은 변', '오래 멈추지 않는 출혈']
    },
    notes: ['의사와 상의 없이 갑자기 끊지 마세요.', '치과 치료·수술 전에는 복용 중이라고 알리세요.'],
    profile: {
      elderly: '출혈 위험을 정기적으로 확인해요.',
      pregnant: '임신 중 사용 경험이 충분하지 않아요. 의사와 상의하세요.'
    }
  },
  {
    id: 'L12', name: '넥시움정', type: '전문', category: '위식도역류',
    ingredients: ['에스오메프라졸'], drugClass: 'ppi',
    aliases: ['넥시움', '에스오메프라졸', 'esomeprazole'],
    efficacy: '위산 분비를 줄여 속쓰림과 역류성 식도염을 치료해요.',
    timing: { code: 'before', label: '식사 1시간 전', detail: '알약은 씹거나 부수지 말고 물과 함께 삼켜요.' },
    foods: [],
    sideEffects: {
      common: ['두통', '설사', '복통'],
      serious: ['계속되는 물 같은 설사', '손발 저림·근육 경련 (장기 복용 시)']
    },
    profile: {
      elderly: '오래 복용하면 뼈가 약해질 수 있어 필요한 기간만 복용해요.',
      pregnant: '임신 중에는 의사와 상의 후 복용하세요.'
    }
  },
  {
    id: 'L13', name: '자이로릭정', type: '전문', category: '통풍',
    ingredients: ['알로푸리놀'], drugClass: 'xo-inhibitor',
    aliases: ['자이로릭', '알로푸리놀', 'allopurinol'],
    efficacy: '요산이 만들어지는 것을 줄여 통풍 발작을 예방해요.',
    timing: { code: 'after', label: '식후', detail: '위장 불편감을 줄이기 위해 식후에 복용해요.' },
    foods: ['alcohol', 'water'],
    sideEffects: {
      common: ['피부 발진', '메스꺼움'],
      serious: ['발진·물집·발열이 함께 생김 (즉시 복용 중단 후 병원)']
    },
    profile: {
      elderly: '신장 기능에 따라 용량을 조절해요.',
      pregnant: '임신 중에는 의사와 상의하세요.'
    }
  },
  {
    id: 'L14', name: '리리카캡슐', type: '전문', category: '신경병증 통증',
    ingredients: ['프레가발린'], drugClass: 'gabapentinoid',
    aliases: ['리리카', '프레가발린', 'pregabalin'],
    efficacy: '신경이 예민해져 생기는 통증(당뇨병성 신경병증, 대상포진 후 통증 등)을 줄여요.',
    timing: { code: 'any', label: '식사와 관계없이', detail: '처방받은 횟수대로 복용해요.' },
    foods: ['alcohol'],
    sideEffects: {
      common: ['어지러움', '졸림', '체중 증가', '손발 부종'],
      serious: ['얼굴·입술 붓기나 숨쉬기 힘듦']
    },
    notes: ['갑자기 끊으면 불면·불안 등이 생길 수 있어요. 끊을 때는 의사와 상의하세요.', '졸릴 수 있으니 운전에 주의하세요.'],
    profile: {
      elderly: '어지러움·졸림으로 넘어질 위험이 커요.',
      pregnant: '임신 중에는 의사와 상의하세요.'
    }
  },
  {
    id: 'L15', name: '타이레놀정500밀리그람', type: '일반', category: '해열·진통',
    ingredients: ['아세트아미노펜'], drugClass: 'analgesic',
    aliases: ['타이레놀', '아세트아미노펜', 'acetaminophen', '타이레놀정'],
    efficacy: '열을 내리고 두통·근육통 등 통증을 줄여요.',
    timing: { code: 'any', label: '식사와 관계없이', detail: '정해진 하루 최대 용량을 넘기지 마세요.' },
    foods: ['alcohol'],
    sideEffects: {
      common: ['드물어요'],
      serious: ['피부가 붉어지고 물집이 생김', '눈이나 피부가 노래짐 (간 손상 의심)']
    },
    notes: ['감기약·진통제 중에도 같은 성분이 든 제품이 많아요. 함께 먹으면 과량이 될 수 있어요.'],
    profile: {
      elderly: '간 기능이 떨어졌다면 용량을 줄일 수 있어요.',
      pregnant: '임신 중에도 비교적 사용되는 성분이지만, 복용 전 의사·약사와 상의하세요.'
    }
  }
];

/* 내장 약물 조합 주의 데이터 (성분 기준, 허가사항의 상호작용 항목 요약)
   ※ DUR API 키가 있으면 식약처 병용금기 정보를 함께 조회합니다. */
window.BM_COMBOS = [
  { a: '와파린', b: '아스피린', level: 'danger', text: '두 약 모두 피를 멈추기 어렵게 해서 출혈 위험이 크게 늘어날 수 있어요.' },
  { a: '와파린', b: '클로피도그렐', level: 'danger', text: '출혈 위험이 크게 늘어날 수 있어요.' },
  { a: '아스피린', b: '클로피도그렐', level: 'warn', text: '의사가 일부러 함께 처방하기도 하지만, 출혈 위험이 커지니 멍·검은 변을 잘 살펴보세요.' },
  { a: '클로피도그렐', b: '에스오메프라졸', level: 'warn', text: '클로피도그렐의 효과가 약해질 수 있어요. 처방 의사에게 함께 복용 중임을 알리세요.' },
  { a: '와파린', b: '아세트아미노펜', level: 'warn', text: '아세트아미노펜을 매일 오래 먹으면 와파린 효과가 강해질 수 있어요(INR 상승).' }
];

/* 같은 계열 중복 확인용 이름 */
window.BM_CLASS_NAMES = {
  statin: '스타틴 계열 고지혈증약',
  antiplatelet: '항혈소판제',
  sulfonylurea: '설포닐우레아 계열 당뇨약',
  ccb: '칼슘채널차단제 계열 혈압약',
  arb: '안지오텐신 수용체 차단제 계열 혈압약',
  ppi: '양성자펌프억제제 계열 위장약'
};
