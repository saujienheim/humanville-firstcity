/* 천안 휴먼빌 퍼스트시티 — 분양 안내 어시스턴트(AI) · 견본주택 방문예약 위젯
 * 외부 유료 API 없이 내장 규칙/키워드 기반으로 동작합니다.
 * 답변 데이터는 이 사이트 HTML(사업개요·입지·단지·평면·커뮤니티·분양안내)에 기록된 검증 정보만 사용합니다.
 */
(function () {
  "use strict";
  if (window.__hvWidget) return;
  window.__hvWidget = true;

  var TEL_HREF = "tel:15551903";
  var TEL_TEXT = "1555-1903";
  var FALLBACK_TEXT = "문의하신 내용은 현재 안내 자료에서 확인되지 않습니다. 실시간 잔여 동·호수와 세부 조건은 1555-1903 또는 견본주택 방문예약으로 바로 확인해 드립니다.";

  var ICON_SPARK = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 3l1.9 5.3L19 10.2l-5.1 1.9L12 17.4l-1.9-5.3L5 10.2l5.1-1.9L12 3z" fill="currentColor"/><path d="M18.6 15.2l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z" fill="currentColor" opacity=".65"/></svg>';
  var ICON_SPARKLE = '<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path d="M12 0c.72 6.62 4.66 10.56 12 12-7.34 1.44-11.28 5.38-12 12-.72-6.62-4.66-10.56-12-12C7.34 10.56 11.28 6.62 12 0z" fill="currentColor"/></svg>';
  var AVATAR_SRC = "assets/ai-bot-cutout.webp";
  var ICON_PHONE = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  var ICON_MIC = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.8" width="6" height="10.6" rx="3"/><path d="M5.2 11a6.8 6.8 0 0 0 13.6 0"/><path d="M12 17.8v3.2"/></svg>';
  var ICON_SEND = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5.5"/><path d="M5.8 11.7L12 5.5l6.2 6.2"/></svg>';

  /* ───────── 상담 지식 데이터 (사이트 HTML 기록 기준) ───────── */
  var TOPICS = [
    { id: "price", label: "분양가가 궁금해요" },
    { id: "contract", label: "계약금·납부 조건" },
    { id: "area", label: "84㎡ 타입별 차이" },
    { id: "option", label: "옵션·발코니 확장" },
    { id: "midloan", label: "중도금·대출 일정" },
    { id: "dongho", label: "동·호수·세대 배치" },
    { id: "location", label: "입지·입주 시기" },
    { id: "visit", label: "견본주택 방문·위치" }
  ];

  var KB = [
    {
      id: "greet",
      keys: ["안녕", "하이", "반가", "헬로", "hello"],
      text: "안녕하세요! 천안 휴먼빌 퍼스트시티 분양 안내 어시스턴트입니다.\n아래 질문을 누르거나 궁금한 내용을 직접 입력해 주세요."
    },
    {
      id: "price", topic: "분양가",
      keys: ["분양가", "분양 금액", "분양금액", "가격", "얼마", "금액", "시세", "평당", "84a", "84b", "84c", "84d"],
      text: "전 세대 전용 84㎡ 단일 평형, 타입별 공급금액(입주자모집공고 기준 최저~최고)입니다.\n• 84A(310세대): 4억 5,640만 ~ 5억 4,570만원\n• 84B(275세대): 4억 7,150만 ~ 5억 4,660만원\n• 84C(335세대): 4억 6,560만 ~ 5억 2,960만원 (2회차 공고 기준)\n• 84D(621세대): 4억 7,500만 ~ 5억 5,630만원\n전체로는 4억 5,640만 ~ 5억 5,630만원이며, 동·호수·층별로 다릅니다. 비규제지역·분양가상한제 미적용 단지로 현재 선착순 동·호 지정 계약이 진행 중입니다.\n실시간 잔여 동·호수와 세부 조건은 1555-1903 또는 견본주택 방문예약으로 바로 확인해 드립니다."
    },
    {
      id: "contract", topic: "계약금·조건",
      keys: ["계약금", "계약 조건", "계약조건", "0원", "규제", "전매", "재당첨", "상한제", "거주제한", "거주의무", "조건", "500", "500만원", "페이백", "금전소비대차", "무이자", "대출", "실부담", "5%", "5프로"],
      text: "실부담 계약금 0원 조건입니다.\n• 계약금 5% 조건: 원래 계약금은 분양가의 5%\n• 계약 시 납부: 500만원만 납부\n• 나머지 계약금: 금전소비대차 약정을 통한 회사 무이자대출로 진행\n• 중도금 진행 시: 500만원 페이백 → 실부담 계약금 0원\n• 중도금 60%: 6회 분납(각 10%), 회차별 지정일 납부 — 중도금 60% 범위 내 대출 가능\n• 잔금 35%: 입주 시 납부\n계약금 5% 조건·금전소비대차 약정·대출 조건·납부 일정은 1555-1903 또는 모델하우스 방문 상담 시 확인해 주세요.\n비규제지역 · 분양가상한제 미적용 · 재당첨·전매·거주 제한 없음(2회차 공고 기준)입니다."
    },
    {
      id: "midloan", topic: "중도금·대출",
      keys: ["중도금", "대출", "분납", "잔금", "이자", "금리", "한도", "대출금"],
      text: "중도금은 분양가의 60%를 6회 분납(각 10%)하며, 회차별 지정일에 납부합니다. 중도금 60% 범위 내에서 대출이 가능합니다.\n• 2회차 공고 기준: 2026.08.20 / 2026.10.20 / 2027.04.20 / 2027.10.20 / 2028.04.20 / 2028.10.20\n• 1회차 기준: 2026.04.20 ~ 2028.10.20\n• 계약금은 계약 시 500만원만 납부하고 나머지는 금전소비대차 약정을 통한 회사 무이자대출로 진행되며, 중도금 진행 시 500만원이 페이백됩니다(실부담 계약금 0원).\n대출 금리·한도 등 세부 조건은 금융기관 및 최신 공고에 따라 달라질 수 있으므로 1555-1903으로 확인해 주세요."
    },
    {
      id: "area", topic: "면적·평면",
      keys: ["면적", "평면", "평수", "평형", "전용", "공급면적", "84", "구조", "4bay", "판상형", "특화", "평면도", "타입"],
      text: "전 세대가 전용 84㎡(실사용 40평형대) 단일 평형이며, 4가지 특화 평면으로 구성됩니다.\n• 84A: 전용 84.9935㎡ · 공급 114.8332㎡ · 310세대\n• 84B: 전용 84.9964㎡ · 공급 115.0370㎡ · 275세대\n• 84C: 전용 84.9982㎡ · 공급 115.4931㎡ · 335세대\n• 84D: 전용 84.9915㎡ · 공급 115.9140㎡ · 621세대\n주방특화·거실특화·수납특화·복합특화 설계와 4BAY 판상형 구조(일부 세대 제외), 전 세대 남향 위주 배치입니다. 타입별 평면도는 <a class=\"hv-inline\" href=\"unit.html\">평면안내 페이지</a>에서 크게 보실 수 있습니다."
    },
    {
      id: "option", topic: "옵션·확장",
      keys: ["옵션", "발코니", "확장", "유상", "마감", "확장비", "확장기본형"],
      text: "발코니 확장은 유상옵션(부가세 포함)이며, 타입별 금액은 다음과 같습니다.\n• 84A 1,500만원 · 84B 1,500만원 · 84C 1,400만원 · 84D 1,600만원\n발코니 확장비 납부는 계약 시 10% · 중도금 10% · 잔금 80%(입주예정일) 구조이며, 분양 계약금 조건과는 별도입니다. 타입별 유상옵션 품목과 세부 금액은 <a class=\"hv-inline\" href=\"unit.html\">평면안내 페이지</a>의 유상옵션 안내 또는 견본주택에서 확인하실 수 있습니다."
    },
    {
      id: "dongho", topic: "동·호수",
      keys: ["동호수", "동·호수", "호수", "동호", "몇동", "동개수", "층수", "몇층", "최고층", "고층", "저층", "세대수", "총세대", "규모", "동 배치", "배치도"],
      text: "천안 휴먼빌 퍼스트시티는 지하 3층~지상 33층, 12개동(101~112동), 총 1,541세대입니다. 전 세대 남향 위주 배치에 4BAY 판상형 구조(일부 세대 제외)로 조성됩니다. 동·호수 배치도는 <a class=\"hv-inline\" href=\"complex.html\">단지안내 페이지</a>에서 확대해 보실 수 있습니다.\n실시간 잔여 동·호수와 세부 조건은 1555-1903 또는 견본주택 방문예약으로 바로 확인해 드립니다."
    },
    {
      id: "location", topic: "입지·입주",
      keys: ["입지", "입주", "입주일", "입주시기", "입주예정", "언제", "교통", "지하철", "부성역", "두정역", "gtx", "천안역", "초등학교", "학교", "학군", "학원", "이마트", "코스트코", "호수공원", "성성", "개발", "사업지", "부대동", "주소", "위치"],
      text: "• 위치: 충청남도 천안시 서북구 부대동 416-1번지 일원\n• 입주예정: 2029년 5월 예정 (정확한 입주일자는 추후 통보)\n• 교통: 삼성대로·번영로·천안대로·천안IC, 1호선 두정역 인근. 1호선 부성역(2029년 예정), 천안역 GTX-C 연장계획 검토 중\n• 생활: 성성호수공원 생활권, 이마트·코스트코·호수공원 상권\n• 교육: 단지 인근 초등학교(예정), 가람중·부성중·오성고, 성성지구 학원가\n성성호수공원을 중심으로 약 2.5만 세대 새 주거타운이 형성되는 생활권입니다. 부성역·GTX-C·초등학교는 예정 또는 검토 사항으로 관계기관 사정에 따라 변경·지연·취소될 수 있습니다."
    },
    {
      id: "visit", topic: "방문·기타",
      keys: ["방문예약", "방문 예약", "예약", "방문", "견본주택", "견본", "모델하우스", "홍보관", "운영시간", "오시는길", "찾아오는", "몇시", "상담시간", "방문신청"],
      text: "견본주택은 충청남도 아산시 배방읍 장재리 1628에 있으며, 운영시간은 10:00~18:00입니다.\n• 홍보관: 충청남도 아산시 배방읍 희망로 32 코아루웰메이드시티 108호\n견본주택 방문예약은 아래 <b>견본주택 방문예약</b> 버튼에서 바로 신청하실 수 있고, 전화 상담은 1555-1903입니다. 운영시간과 위치는 변경될 수 있으니 방문 전 전화로 확인해 주세요."
    },
    {
      id: "community",
      keys: ["커뮤니티", "라운지", "키즈클럽", "체육관", "독서실", "북클럽", "피트니스", "gx룸", "골프", "샤워", "h클럽", "게스트하우스", "다목적룸", "부대복리", "시설"],
      text: "커뮤니티는 지하 2층과 지하 3층에 마련됩니다.\n• 지하 2층: 휴먼빌 라운지, 키즈클럽, 다목적 실내체육관, 독서실, 북클럽, 다목적룸 1\n• 지하 3층: 골프클럽, GX룸, 피트니스, 샤워실(남·여), 다목적룸 2·3, h클럽\n• 별도: 휴먼빌 게스트하우스(패밀리형·원룸형)\n구성·운영은 인허가 및 입주 후 운영 방식에 따라 변경될 수 있습니다."
    },
    {
      id: "program",
      keys: ["프로그램", "발레", "농구", "튼튼체육", "전태풍", "클리닉", "신체놀이", "특화 프로그램"],
      text: "입주민 자녀와 입주민을 위한 특화 프로그램입니다.\n• 유아·초등: 튼튼체육(신체놀이), 발레스타(유연성·표현력)\n• 청소년·성인: 전태풍 농구 클리닉, 성인 GX 프로그램\n일신건영㈜와 ㈜스테디 간 업무협약(MOU)으로 제공되는 프로그램이며, 입주 후 일정 기간 무상 제공 예정이고 이후 만족도에 따라 자율 운영으로 전환됩니다. 내용·인원·이용횟수는 변경될 수 있습니다."
    },
    {
      id: "system",
      keys: ["시스템", "스마트", "안전", "cctv", "무인택배", "안면인식", "홈네트워크", "월패드", "주차", "전기차", "태양광", "미세먼지", "주차대수", "주차장"],
      text: "단지 시스템은 편의·스마트·안전으로 구성됩니다.\n• 주차: 지하 2,151대 + 지상 근생 16대, 전기차 급속 22대·완속 87대\n• 편의: 주차장 환기, 주차 유도, 태양광, 난방 제어, 세대 환기 제어, E/V 냉난방·공기청정, E/V 자동 호출\n• 스마트: 홈 네트워크(Wall Pad), 공동현관 안면인식 출입 통제, 방문 차량 사전등록, SID(Smart Info Display)\n• 안전: 미세먼지 저감 시스템, 500만 화소급 CCTV, 무인택배, 비상벨, 차량번호 인식 주차 관제\n사양은 인허가·현장 여건·입주 후 운영 방식에 따라 변경될 수 있습니다."
    },
    {
      id: "green",
      keys: ["조경", "중앙광장", "물놀이터", "리빙가든", "광장", "산책로", "놀이터", "녹지", "조감도", "건폐율", "용적률", "대지면적", "연면적"],
      text: "약 40%의 조경 비율(축구장 약 4배 규모)로 조성되는 친환경 단지입니다.\n• 대지면적 75,838㎡ · 건폐율 13.18% · 용적률 237.40%\n• 중앙광장, 커뮤니티 광장, 리빙가든, 물놀이터, 어린이놀이터, 산책로, 주민운동시설\n• 채광과 통풍을 고려한 전 세대 남향 위주 배치, 4BAY 판상형 구조(일부 세대 제외)\n조경·시설물은 인허가 및 시공 과정에서 변경될 수 있습니다."
    },
    {
      id: "brand",
      keys: ["시행", "시공", "시공사", "일신건영", "휴먼빌", "브랜드", "건설사", "수상"],
      text: "시행·시공은 일신건영㈜, 브랜드는 휴먼빌입니다. 1989년 설립 이래 37년간 주거문화를 선도해 온 일신건영이 천안 첫 번째 휴먼빌 프리미엄 단지를 완성합니다.\n• 2024 한경주거문화대상 아파트 대상\n• 2018 한국건축문화대상 우수상\n• 2011 주택건설의 날 금탑산업훈장\n• 2003 대통령 산업포장"
    },
    {
      id: "schedule",
      keys: ["일정", "청약", "청약일", "접수", "당첨", "발표", "계약일", "모집공고", "공고", "1회차", "2회차", "회차", "특별공급", "순위"],
      text: "입주자모집공고 기준 분양 일정입니다.\n• 1회차(2025.10.17 공고, 1,232세대): 일반 1순위 2025.10.28 · 당첨 발표 2025.11.04 · 계약 2025.11.16~18\n• 2회차(2026.04.24 공고, 84C 309세대): 일반 1순위 2026.05.06 · 당첨 발표 2026.05.13 · 계약 2026.05.26~28\n현재는 선착순 동·호 지정 계약이 진행 중이며, 가능 세대와 조건은 변동될 수 있습니다."
    },
    {
      id: "leftover",
      keys: ["잔여", "남은", "가능 세대", "가능세대", "분양중", "계약 가능", "계약가능", "현황", "남아", "남았"],
      text: "현재는 선착순 동·호 지정 계약이 진행 중이며, 가능 세대는 변동될 수 있습니다.\n실시간 잔여 동·호수와 세부 조건은 1555-1903 또는 견본주택 방문예약으로 바로 확인해 드립니다."
    },
    {
      id: "contact",
      keys: ["전화", "번호", "문의", "연락", "상담", "1555"],
      text: "분양문의·방문예약 대표번호는 1555-1903입니다. 전화 상담 또는 견본주택 방문예약으로 가능 세대와 분양 조건을 안내해 드립니다."
    },
    {
      id: "benefit",
      keys: ["혜택", "선물", "사례품"],
      text: "현재 안내 자료에서 확인되는 방문 관련 추가 혜택은 없습니다. 자세한 내용은 1555-1903 또는 견본주택 방문예약으로 확인해 주세요."
    }
  ];

  function kbById(id) {
    for (var i = 0; i < KB.length; i++) if (KB[i].id === id) return KB[i];
    return null;
  }
  function normalize(s) {
    return String(s || "").toLowerCase().replace(/\s+/g, "");
  }
  function answerFor(q) {
    var n = normalize(q);
    if (!n) return null;
    var best = null, bestScore = 0;
    for (var i = 0; i < KB.length; i++) {
      var e = KB[i], score = 0;
      for (var j = 0; j < e.keys.length; j++) {
        var k = normalize(e.keys[j]);
        if (k && n.indexOf(k) !== -1) score += k.length;
      }
      if (score > bestScore) { bestScore = score; best = e; }
    }
    return bestScore > 0 ? best : null;
  }

  /* ───────── DOM 구성 ───────── */
  var root = document.createElement("div");
  root.className = "hv-root";
  root.id = "hvRoot";
  root.innerHTML = [
    '<button type="button" class="hv-fab" id="hvFab" aria-haspopup="dialog" aria-controls="hvBotModal" aria-expanded="false" aria-label="24시간 대기중 · 분양 안내 AI 어시스턴트 열기">',
      '<span class="hv-fab-top"><img src="' + AVATAR_SRC + '" alt="" width="64" height="77"></span>',
      '<span class="hv-fab-sparkle hv-sp1" aria-hidden="true">' + ICON_SPARKLE + '</span>',
      '<span class="hv-fab-sparkle hv-sp2" aria-hidden="true">' + ICON_SPARKLE + '</span>',
      '<span class="hv-fab-sparkle hv-sp3" aria-hidden="true">' + ICON_SPARKLE + '</span>',
      '<span class="hv-fab-txt"><span class="hv-fab-sheen" aria-hidden="true"></span><small><i class="hv-fab-live" aria-hidden="true"></i>24시간 대기중!</small><strong>AI 상담</strong></span>',
    '</button>',

    '<div class="hv-bot-modal" id="hvBotModal" role="dialog" aria-modal="true" aria-labelledby="hvBotTitle" hidden>',
      '<div class="hv-bot-backdrop" data-hv-close-bot></div>',
      '<section class="hv-bot-panel" id="hvBotPanel" tabindex="-1">',
        '<header class="hv-bot-head">',
          '<div class="hv-bot-id">',
            '<span class="hv-bot-avatar"><img src="' + AVATAR_SRC + '" alt="" width="38" height="46"></span>',
            '<div class="hv-bot-brand"><span class="hv-bot-eyebrow">CHEONAN HUMANVILL FIRST CITY</span><strong id="hvBotTitle">분양 안내 어시스턴트</strong></div>',
          '</div>',
          '<button type="button" class="hv-x" data-hv-close-bot aria-label="분양 안내 어시스턴트 닫기">×</button>',
        '</header>',
        '<div class="hv-util-bar">',
          '<button type="button" class="hv-util" id="hvVoiceToggle" role="switch" aria-checked="false"><span>음성 안내</span><span class="hv-switch" aria-hidden="true"></span><span class="hv-state" id="hvVoiceState">꺼짐</span></button>',
          '<span class="hv-util-sep" aria-hidden="true"></span>',
          '<button type="button" class="hv-util" id="hvNewChat">대화 초기화</button>',
          '<span class="hv-util-sep" aria-hidden="true"></span>',
          '<button type="button" class="hv-util" id="hvPrevQ">이전 질문</button>',
          '<button type="button" class="hv-util gold" data-hv-open-visit>방문예약</button>',
        '</div>',
        '<div class="hv-topics"><div class="hv-topics-label">자주 찾는 질문</div><div class="hv-topic-grid" id="hvTopicGrid"></div></div>',
        '<div class="hv-chat" id="hvChat" aria-live="polite"></div>',
        '<div class="hv-bot-foot">',
          '<div class="hv-composer">',
            '<input class="hv-input" id="hvInput" type="text" autocomplete="off" placeholder="궁금한 내용을 입력해 주세요" aria-label="질문 입력">',
            '<button type="button" class="hv-c-btn hv-mic" id="hvMic" aria-label="음성 입력">' + ICON_MIC + '</button>',
            '<button type="button" class="hv-c-btn send" id="hvSend" aria-label="전송">' + ICON_SEND + '</button>',
          '</div>',
          '<p class="hv-foot-note">개인정보를 입력하지 마세요. 음성 입력은 브라우저의 음성 인식을 이용합니다.</p>',
        '</div>',
      '</section>',
    '</div>',

    '<div class="hv-visit-modal" id="hvVisitModal" role="dialog" aria-modal="true" aria-labelledby="hvVisitTitle" hidden>',
      '<div class="hv-visit-backdrop" data-hv-close-visit></div>',
      '<section class="hv-visit-panel" id="hvVisitPanel" tabindex="-1">',
        '<div class="hv-vm-grip" aria-hidden="true"></div>',
        '<header class="hv-vm-head">',
          '<div class="hv-vm-heading">',
            '<span class="hv-vm-eyebrow">MODEL HOUSE PRIVATE TOUR</span>',
            '<h3 class="hv-vm-title" id="hvVisitTitle">모델하우스 사전 방문 예약</h3>',
            '<p class="hv-vm-sub">1:1 맞춤 상담 · 천안 휴먼빌 퍼스트시티</p>',
          '</div>',
          '<button type="button" class="hv-x hv-vm-close" data-hv-close-visit aria-label="방문예약 닫기">×</button>',
        '</header>',
        '<ol class="hv-steps" aria-label="예약 진행 단계">',
          '<li class="hv-step is-active" data-step="1" aria-current="step"><span class="hv-step-no">1</span><span class="hv-step-txt">일시 선택</span></li>',
          '<li class="hv-step-line" aria-hidden="true"></li>',
          '<li class="hv-step" data-step="2"><span class="hv-step-no">2</span><span class="hv-step-txt">예약자 정보</span></li>',
        '</ol>',
        '<div class="hv-vm-body" id="hvVisitBody">',
          '<section class="hv-vm-step" id="hvStep1" aria-label="1단계 일시 선택">',
            '<div class="hv-cal">',
              '<div class="hv-cal-head">',
                '<button type="button" class="hv-cal-nav" id="hvCalPrev" aria-label="이전 달">‹</button>',
                '<strong class="hv-cal-month" id="hvCalLabel">2026년 12월</strong>',
                '<button type="button" class="hv-cal-nav" id="hvCalNext" aria-label="다음 달">›</button>',
              '</div>',
              '<div class="hv-cal-dow" aria-hidden="true"><span class="sun">일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span class="sat">토</span></div>',
              '<div class="hv-cal-grid" id="hvCalGrid" role="group" aria-label="방문 날짜 선택"></div>',
            '</div>',
            '<div class="hv-time-wrap" id="hvTimeWrap">',
              '<div class="hv-time-group">',
                '<div class="hv-time-label"><span class="hv-time-label-en">AM</span>오전</div>',
                '<div class="hv-time-grid" id="hvTimeAm" role="group" aria-label="오전 시간 선택"></div>',
              '</div>',
              '<div class="hv-time-group">',
                '<div class="hv-time-label"><span class="hv-time-label-en">PM</span>오후</div>',
                '<div class="hv-time-grid" id="hvTimePm" role="group" aria-label="오후 시간 선택"></div>',
              '</div>',
            '</div>',
            '<p class="hv-vm-err" id="hvStep1Err" role="alert"></p>',
            '<button type="button" class="hv-vm-primary" id="hvStep1Next" disabled>다음 · 예약자 정보 입력</button>',
          '</section>',
          '<section class="hv-vm-step" id="hvStep2" aria-label="2단계 예약자 정보" hidden>',
            '<div class="hv-pickbar">',
              '<div class="hv-pickbar-txt"><span class="hv-pickbar-label">선택한 일시</span><strong id="hvPickSummary">—</strong></div>',
              '<button type="button" class="hv-pickbar-change" id="hvPickChange">변경</button>',
            '</div>',
            '<form id="hvVisitForm" novalidate>',
              '<div class="hv-hp" aria-hidden="true"><label for="hvHoney">회사명</label><input id="hvHoney" name="_honey" type="text" tabindex="-1" autocomplete="off"></div>',
              '<div class="hv-ul-field" id="hvFName">',
                '<label for="hvName">예약자 성함</label>',
                '<input id="hvName" type="text" placeholder="성함을 입력해 주세요" autocomplete="name" maxlength="20">',
              '</div>',
              '<div class="hv-ul-field" id="hvFPhone">',
                '<label for="hvPhone">휴대폰 번호</label>',
                '<input id="hvPhone" type="tel" inputmode="numeric" placeholder="010-0000-0000" autocomplete="tel" maxlength="13">',
              '</div>',
              '<label class="hv-consent-v2" for="hvAgree">',
                '<input type="checkbox" id="hvAgree">',
                '<span class="hv-chk" aria-hidden="true"></span>',
                '<span class="hv-consent-txt">방문 상담 안내를 위한 개인정보 수집·이용에 동의합니다.</span>',
              '</label>',
              '<p class="hv-vm-err" id="hvErr" role="alert"></p>',
              '<div class="hv-vm-actions">',
                '<button type="button" class="hv-vm-back" id="hvStep2Back">이전</button>',
                '<button type="submit" class="hv-vm-primary hv-vm-submit" id="hvSubmitBtn">사전 방문예약 접수하기</button>',
              '</div>',
            '</form>',
          '</section>',
          '<section class="hv-vm-step hv-done" id="hvStep3" aria-label="예약 접수 확인" hidden>',
            '<div class="hv-done-ic" id="hvDoneIc"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11"/></svg></div>',
            '<h4 class="hv-done-title" id="hvDoneTitle">방문예약이 접수되었습니다.</h4>',
            '<p class="hv-done-sub" id="hvDoneSub">확인 후 대표번호 ' + TEL_TEXT + '으로 안내 연락드리겠습니다.</p>',
            '<div class="hv-summary"><div><span>방문 희망일</span><b id="hvSumDate"></b></div><div><span>방문 희망시간</span><b id="hvSumTime"></b></div><div><span>예약자 성함</span><b id="hvSumName"></b></div><div><span>연락처</span><b id="hvSumPhone"></b></div></div>',
            '<a class="hv-done-go" id="hvGoReserve" href="' + TEL_HREF + '">' + ICON_PHONE + '전화 문의 · ' + TEL_TEXT + '</a>',
            '<button type="button" class="hv-done-copy" id="hvRetry" hidden>다시 시도</button>',
            '<p class="hv-done-note" id="hvDoneNote" hidden></p>',
            '<button type="button" class="hv-done-back" id="hvBackEdit" hidden>일정 수정하기</button>',
            '<button type="button" class="hv-done-close" id="hvDoneClose" data-hv-close-visit>닫기</button>',
          '</section>',
        '</div>',
      '</section>',
    '</div>'
  ].join("");
  document.body.appendChild(root);

  var fabBtn = root.querySelector("#hvFab");
  var botModal = root.querySelector("#hvBotModal");
  var panel = root.querySelector("#hvBotPanel");
  var chatEl = root.querySelector("#hvChat");
  var topicGrid = root.querySelector("#hvTopicGrid");
  var inputEl = root.querySelector("#hvInput");
  var sendBtn = root.querySelector("#hvSend");
  var micBtn = root.querySelector("#hvMic");
  var newChatBtn = root.querySelector("#hvNewChat");
  var prevBtn = root.querySelector("#hvPrevQ");
  var voiceToggle = root.querySelector("#hvVoiceToggle");
  var voiceState = root.querySelector("#hvVoiceState");

  var visitModal = root.querySelector("#hvVisitModal");
  var visitPanel = root.querySelector("#hvVisitPanel");
  var visitBody = root.querySelector("#hvVisitBody");
  var stepsEl = root.querySelector(".hv-steps");
  var step1El = root.querySelector("#hvStep1");
  var step2El = root.querySelector("#hvStep2");
  var step3El = root.querySelector("#hvStep3");
  var form = root.querySelector("#hvVisitForm");
  var nameField = root.querySelector("#hvFName");
  var phoneField = root.querySelector("#hvFPhone");
  var nameInput = root.querySelector("#hvName");
  var phoneInput = root.querySelector("#hvPhone");
  var agreeInput = root.querySelector("#hvAgree");
  var errEl = root.querySelector("#hvErr");
  var step1Err = root.querySelector("#hvStep1Err");
  var calPrev = root.querySelector("#hvCalPrev");
  var calNext = root.querySelector("#hvCalNext");
  var calLabel = root.querySelector("#hvCalLabel");
  var calGrid = root.querySelector("#hvCalGrid");
  var timeWrap = root.querySelector("#hvTimeWrap");
  var timeAm = root.querySelector("#hvTimeAm");
  var timePm = root.querySelector("#hvTimePm");
  var pickSummary = root.querySelector("#hvPickSummary");
  var pickChange = root.querySelector("#hvPickChange");
  var step1Next = root.querySelector("#hvStep1Next");
  var step2Back = root.querySelector("#hvStep2Back");
  var doneTitle = root.querySelector("#hvDoneTitle");
  var doneSub = root.querySelector("#hvDoneSub");
  var sumName = root.querySelector("#hvSumName");
  var sumPhone = root.querySelector("#hvSumPhone");
  var sumDate = root.querySelector("#hvSumDate");
  var sumTime = root.querySelector("#hvSumTime");
  var goReserve = root.querySelector("#hvGoReserve");
  var backEdit = root.querySelector("#hvBackEdit");
  var submitBtn = root.querySelector("#hvSubmitBtn");
  var honeyInput = root.querySelector("#hvHoney");
  var retryBtn = root.querySelector("#hvRetry");
  var doneNote = root.querySelector("#hvDoneNote");
  var doneIc = root.querySelector("#hvDoneIc");

  /* 주제 버튼 */
  TOPICS.forEach(function (t) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "hv-topic";
    b.setAttribute("data-topic", t.id);
    b.textContent = t.label;
    topicGrid.appendChild(b);
  });

  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  /* ───────── 날짜 유틸 ───────── */
  var DOW = ["일", "월", "화", "수", "목", "금", "토"];
  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  var TODAY = startOfDay(new Date());
  function ymd(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  function parseISO(s) {
    var p = String(s || "").split("-");
    if (p.length !== 3) return null;
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return isNaN(d.getTime()) ? null : d;
  }
  function fmtDate(iso) {
    var d = parseISO(iso);
    if (!d) return iso;
    return d.getFullYear() + "년 " + (d.getMonth() + 1) + "월 " + d.getDate() + "일 (" + DOW[d.getDay()] + ")";
  }

  function fmtShortDate(iso) {
    var d = parseISO(iso);
    if (!d) return iso || "";
    return d.getFullYear() + "." + pad2(d.getMonth() + 1) + "." + pad2(d.getDate()) + " (" + DOW[d.getDay()] + ")";
  }

  /* ───────── AI 상담사 ───────── */
  var askedStack = [];
  var voiceOn = false;

  function renderAnswer(text) {
    var lines = String(text).split("\n");
    var out = "";
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i];
      if (l.indexOf("• ") === 0) out += '<span class="hv-li">' + l.slice(2) + "</span>";
      else out += '<span class="hv-line">' + l + "</span>";
    }
    out += '<span class="hv-actions"><a class="hv-act" href="' + TEL_HREF + '">' + ICON_PHONE + "전화 상담 " + TEL_TEXT + '</a><button type="button" class="hv-act visit" data-hv-open-visit>견본주택 방문예약</button></span>';
    return out;
  }
  function plainText(html) {
    var tmp = document.createElement("div");
    tmp.innerHTML = html;
    return (tmp.textContent || "").replace(/\s+/g, " ").trim();
  }
  function speakIfOn(html) {
    if (!voiceOn) return;
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(plainText(html));
      u.lang = "ko-KR";
      u.rate = 1;
      window.speechSynthesis.speak(u);
    } catch (e) { /* noop */ }
  }
  function addMsg(role, content) {
    var d = document.createElement("div");
    d.className = "hv-msg " + role;
    if (role === "user") d.textContent = content;
    else d.innerHTML = content;
    chatEl.appendChild(d);
    chatEl.scrollTop = chatEl.scrollHeight;
    if (role === "bot") speakIfOn(content);
    return d;
  }
  function setActiveTopic(id) {
    var btns = topicGrid.querySelectorAll(".hv-topic");
    for (var i = 0; i < btns.length; i++) {
      if (id && btns[i].getAttribute("data-topic") === id) btns[i].classList.add("active");
      else btns[i].classList.remove("active");
    }
  }
  function askText(q, opts) {
    q = (q || "").trim();
    if (!q) return;
    opts = opts || {};
    addMsg("user", q);
    panel.classList.add("chatting");
    var entry = opts.topicId ? kbById(opts.topicId) : answerFor(q);
    addMsg("bot", renderAnswer(entry ? entry.text : FALLBACK_TEXT));
    if (!opts.noPush) askedStack.push({ q: q, topicId: opts.topicId || null });
    setActiveTopic(opts.topicId || null);
  }
  function greet() {
    addMsg("bot", "안녕하세요! 천안 휴먼빌 퍼스트시티 <b>분양 안내 어시스턴트</b>입니다.<br>아래 질문을 누르거나 궁금한 내용을 직접 입력해 주세요. 24시간 언제든 안내해 드립니다.<br>실시간 잔여 동·호수와 세부 조건도 " + TEL_TEXT + " 또는 방문예약으로 바로 확인하실 수 있습니다.");
  }

  topicGrid.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest(".hv-topic") : null;
    if (!b) return;
    askText(b.textContent, { topicId: b.getAttribute("data-topic") });
  });

  function submitInput() {
    var q = inputEl.value.trim();
    if (!q) { try { inputEl.focus(); } catch (e) {} return; }
    inputEl.value = "";
    askText(q);
  }
  sendBtn.addEventListener("click", submitInput);
  inputEl.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); submitInput(); }
  });

  newChatBtn.addEventListener("click", function () {
    chatEl.innerHTML = "";
    askedStack = [];
    panel.classList.remove("chatting");
    setActiveTopic(null);
    if (voiceOn) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    greet();
  });

  prevBtn.addEventListener("click", function () {
    if (!askedStack.length) {
      addMsg("bot", "아직 이전 질문 내역이 없습니다. 위 주제 버튼을 누르거나 궁금한 내용을 입력해 보세요.");
      return;
    }
    var item = askedStack.length >= 2 ? askedStack[askedStack.length - 2] : askedStack[askedStack.length - 1];
    panel.classList.add("chatting");
    addMsg("user", "이전 질문 · " + item.q);
    var entry = item.topicId ? kbById(item.topicId) : answerFor(item.q);
    addMsg("bot", renderAnswer(entry ? entry.text : FALLBACK_TEXT));
    setActiveTopic(item.topicId || null);
  });

  /* 음성 상담 토글 (Web Speech Synthesis) */
  voiceToggle.addEventListener("click", function () {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      addMsg("bot", "이 브라우저에서는 음성 안내(답변 읽어주기)를 지원하지 않습니다.");
      return;
    }
    voiceOn = !voiceOn;
    voiceToggle.setAttribute("aria-checked", voiceOn ? "true" : "false");
    voiceState.textContent = voiceOn ? "켜짐" : "꺼짐";
    if (!voiceOn) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    else addMsg("bot", "음성 안내를 켰습니다. 이제 답변을 소리로 읽어 드립니다.");
  });

  /* 음성 입력 (Web Speech API SpeechRecognition) */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var recognizer = null;
  var listening = false;
  function setListening(on) {
    listening = on;
    micBtn.classList.toggle("listening", on);
    micBtn.setAttribute("aria-label", on ? "음성 입력 중지" : "음성 입력");
  }
  micBtn.addEventListener("click", function () {
    if (!SR) {
      addMsg("bot", "이 브라우저에서는 음성 입력을 지원하지 않습니다. 키보드로 궁금한 내용을 입력해 주세요.");
      return;
    }
    if (listening) { try { recognizer && recognizer.stop(); } catch (e) {} return; }
    try {
      recognizer = new SR();
      recognizer.lang = "ko-KR";
      recognizer.interimResults = false;
      recognizer.maxAlternatives = 1;
      recognizer.onstart = function () { setListening(true); };
      recognizer.onresult = function (ev) {
        var text = "";
        try { text = ev.results[0][0].transcript || ""; } catch (e) {}
        text = text.trim();
        if (text) { inputEl.value = text; askText(text); inputEl.value = ""; }
      };
      recognizer.onerror = function (ev) {
        setListening(false);
        if (ev && ev.error === "not-allowed") addMsg("bot", "마이크 권한이 필요합니다. 브라우저의 마이크 권한을 허용한 뒤 다시 눌러 주세요.");
        else addMsg("bot", "음성 입력을 사용할 수 없습니다. 키보드로 궁금한 내용을 입력해 주세요.");
      };
      recognizer.onend = function () { setListening(false); };
      recognizer.start();
    } catch (e) {
      setListening(false);
      addMsg("bot", "음성 입력을 시작하지 못했습니다. 키보드로 궁금한 내용을 입력해 주세요.");
    }
  });

  /* ───────── 모달 열기/닫기 ───────── */
  function hideMenu() {
    var mo = document.getElementById("menuOverlay");
    if (mo && !mo.hidden) {
      mo.hidden = true;
      document.body.classList.remove("menu-open");
      var mb = document.getElementById("menuBtn");
      if (mb) mb.setAttribute("aria-expanded", "false");
    }
  }
  function syncLock() {
    var locked = !botModal.hidden || !visitModal.hidden;
    if (locked) document.body.classList.add("hv-lock");
    else document.body.classList.remove("hv-lock");
  }
  function openBot() {
    visitModal.hidden = true;
    hideMenu();
    botModal.hidden = false;
    fabBtn.setAttribute("aria-expanded", "true");
    syncLock();
    chatEl.scrollTop = chatEl.scrollHeight;
    try { panel.focus({ preventScroll: true }); } catch (e) { try { panel.focus(); } catch (e2) {} }
  }
  function closeBot() {
    if (botModal.hidden) return;
    botModal.hidden = true;
    fabBtn.setAttribute("aria-expanded", "false");
    if (voiceOn) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    if (listening && recognizer) { try { recognizer.stop(); } catch (e) {} }
    syncLock();
  }
  function openVisit() {
    closeBot();
    hideMenu();
    if (completed) resetVisitForm();
    visitModal.hidden = false;
    syncLock();
    try { visitPanel.focus({ preventScroll: true }); } catch (e) { try { visitPanel.focus(); } catch (e2) {} }
  }
  function closeVisit() {
    if (visitModal.hidden) return;
    visitModal.hidden = true;
    syncLock();
  }

  fabBtn.addEventListener("click", function () {
    if (botModal.hidden) openBot(); else closeBot();
  });
  root.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest("[data-hv-open-visit]")) { e.preventDefault(); openVisit(); return; }
    if (t.closest("[data-hv-close-bot]")) { e.preventDefault(); closeBot(); return; }
    if (t.closest("[data-hv-close-visit]")) { e.preventDefault(); closeVisit(); return; }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!visitModal.hidden) closeVisit();
    else if (!botModal.hidden) closeBot();
  });

  /* 기존 페이지의 예약 링크는 방문예약 모달로 연결 (위젯 내부 링크는 제외) */
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    if (root.contains(a)) return;
    var href = a.getAttribute("href") || "";
    if (href.indexOf("naver.me/xEX4ZdLd") !== -1 || a.hasAttribute("data-hv-open-visit")) {
      e.preventDefault();
      openVisit();
    }
  });

  /* ───────── 방문예약 폼 v2 (2단계 위저드 + FormSubmit AJAX 직결 접수) ───────── */
  var selDate = "";
  var selTime = "";
  var completed = false;
  var currentStep = 1;
  var lastCopyStr = "";
  var submitting = false;
  var FORM_ENDPOINT = "https://formsubmit.co/ajax/sh1986@naver.com";
  var FORM_SUBJECT = "[천안 휴먼빌 퍼스트시티] 새 방문예약 접수";
  var COMPLEX_NAME = "천안 휴먼빌 퍼스트시티";
  var ICON_CHECK = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11"/></svg>';
  var ICON_PHONE_LG = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  var viewYear = TODAY.getFullYear();
  var viewMonth = TODAY.getMonth();
  var MAX_MONTHS = 6;
  var AM_SLOTS = ["10:00", "11:00", "12:00"];
  var PM_SLOTS = ["13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

  function fmtPhone(d) {
    if (d.indexOf("02") === 0) {
      if (d.length > 6) return d.slice(0, 2) + "-" + d.slice(2, 6) + "-" + d.slice(6, 10);
      if (d.length > 2) return d.slice(0, 2) + "-" + d.slice(2);
      return d;
    }
    if (d.length > 7) return d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7, 11);
    if (d.length > 3) return d.slice(0, 3) + "-" + d.slice(3);
    return d;
  }
  phoneInput.addEventListener("input", function () {
    var d = phoneInput.value.replace(/\D/g, "").slice(0, 11);
    phoneInput.value = fmtPhone(d);
  });

  function fmtPick(iso, time) {
    return fmtShortDate(iso) + " · " + time;
  }
  function monthIdx(y, m) { return y * 12 + m; }

  function buildTimeButtons() {
    timeAm.innerHTML = "";
    timePm.innerHTML = "";
    [[timeAm, AM_SLOTS], [timePm, PM_SLOTS]].forEach(function (pair) {
      var box = pair[0], slots = pair[1];
      slots.forEach(function (t) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "hv-time-btn";
        b.setAttribute("data-time", t);
        b.setAttribute("aria-pressed", t === selTime ? "true" : "false");
        b.textContent = t;
        box.appendChild(b);
      });
    });
  }

  function renderCal() {
    calLabel.textContent = viewYear + "년 " + (viewMonth + 1) + "월";
    var curIdx = monthIdx(TODAY.getFullYear(), TODAY.getMonth());
    var idx = monthIdx(viewYear, viewMonth);
    calPrev.disabled = idx <= curIdx;
    calNext.disabled = idx >= curIdx + (MAX_MONTHS - 1);
    calGrid.innerHTML = "";
    var firstDow = new Date(viewYear, viewMonth, 1).getDay();
    var daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    for (var p = 0; p < firstDow; p++) {
      var padCell = document.createElement("span");
      padCell.className = "hv-cal-pad";
      padCell.setAttribute("aria-hidden", "true");
      calGrid.appendChild(padCell);
    }
    for (var dd = 1; dd <= daysInMonth; dd++) {
      var date = new Date(viewYear, viewMonth, dd);
      var iso = ymd(date);
      var dow = date.getDay();
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hv-cal-day";
      if (dow === 0) btn.classList.add("is-sun");
      if (dow === 6) btn.classList.add("is-sat");
      if (iso === ymd(TODAY)) btn.classList.add("is-today");
      if (date < TODAY) { btn.disabled = true; btn.classList.add("is-off"); }
      if (iso === selDate) { btn.classList.add("is-selected"); btn.setAttribute("aria-pressed", "true"); }
      else btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("data-date", iso);
      btn.setAttribute("aria-label", date.getFullYear() + "년 " + (date.getMonth() + 1) + "월 " + dd + "일 " + DOW[dow] + "요일");
      btn.innerHTML = '<span class="d">' + dd + '</span>';
      calGrid.appendChild(btn);
    }
  }

  function updateStep1State() {
    step1Next.disabled = !(selDate && selTime);
    if (selDate && selTime) pickSummary.textContent = fmtPick(selDate, selTime);
    else if (selDate) pickSummary.textContent = fmtShortDate(selDate) + " · 시간 선택";
    else pickSummary.textContent = "—";
  }

  function selectDate(iso) {
    if (!iso) return;
    selDate = iso;
    step1Err.textContent = "";
    renderCal();
    updateStep1State();
  }

  function selectTime(t) {
    if (!t) return;
    selTime = t;
    step1Err.textContent = "";
    var btns = timeWrap.querySelectorAll(".hv-time-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-pressed", btns[i].getAttribute("data-time") === t ? "true" : "false");
    }
    updateStep1State();
  }

  function goStep(n) {
    currentStep = n;
    step1El.hidden = n !== 1;
    step2El.hidden = n !== 2;
    step3El.hidden = n !== 3;
    var items = stepsEl.querySelectorAll(".hv-step");
    for (var i = 0; i < items.length; i++) {
      var s = +items[i].getAttribute("data-step");
      items[i].classList.toggle("is-active", s === n);
      items[i].classList.toggle("is-done", s < n);
      if (s === n) items[i].setAttribute("aria-current", "step");
      else items[i].removeAttribute("aria-current");
    }
    visitBody.scrollTop = 0;
  }

  calGrid.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest(".hv-cal-day") : null;
    if (!b || b.disabled) return;
    selectDate(b.getAttribute("data-date"));
  });
  calPrev.addEventListener("click", function () {
    if (calPrev.disabled) return;
    viewMonth -= 1;
    if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
    renderCal();
  });
  calNext.addEventListener("click", function () {
    if (calNext.disabled) return;
    viewMonth += 1;
    if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
    renderCal();
  });
  timeWrap.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest(".hv-time-btn") : null;
    if (!b) return;
    selectTime(b.getAttribute("data-time"));
  });
  step1Next.addEventListener("click", function () {
    if (step1Next.disabled) return;
    goStep(2);
    try { nameInput.focus({ preventScroll: true }); } catch (e) {}
  });
  pickChange.addEventListener("click", function () { goStep(1); });
  step2Back.addEventListener("click", function () { goStep(1); });

  function resetVisitForm() {
    form.reset();
    selDate = "";
    selTime = "";
    completed = false;
    lastCopyStr = "";
    errEl.textContent = "";
    step1Err.textContent = "";
    [nameField, phoneField].forEach(function (f) { f.classList.remove("err"); });
    step3El.classList.remove("is-success", "is-fallback");
    retryBtn.hidden = true;
    doneNote.hidden = true;
    doneNote.textContent = "";
    backEdit.hidden = true;
    if (honeyInput) honeyInput.value = "";
    setSubmitting(false);
    viewYear = TODAY.getFullYear();
    viewMonth = TODAY.getMonth();
    buildTimeButtons();
    renderCal();
    updateStep1State();
    goStep(1);
  }

  function setSubmitting(on) {
    submitting = on;
    submitBtn.disabled = on;
    submitBtn.classList.toggle("is-loading", on);
    submitBtn.setAttribute("aria-busy", on ? "true" : "false");
    submitBtn.textContent = on ? "접수 중..." : "사전 방문예약 접수하기";
    retryBtn.disabled = on;
    retryBtn.textContent = on ? "접수 중..." : "다시 시도";
    pickChange.disabled = on;
    step2Back.disabled = on;
  }

  function fillSummary(data) {
    sumName.textContent = data.name;
    sumPhone.textContent = data.phone;
    sumDate.textContent = fmtShortDate(data.date);
    sumTime.textContent = data.time;
  }

  function showSuccess(data) {
    completed = true;
    step3El.classList.remove("is-fallback");
    step3El.classList.add("is-success");
    doneIc.innerHTML = ICON_CHECK;
    doneTitle.textContent = "방문예약이 접수되었습니다.";
    doneSub.textContent = "확인 후 대표번호 " + TEL_TEXT + "으로 안내 연락드리겠습니다.";
    fillSummary(data);
    goReserve.innerHTML = ICON_PHONE + "전화 문의 · " + TEL_TEXT;
    goReserve.setAttribute("href", TEL_HREF);
    retryBtn.hidden = true;
    doneNote.hidden = true;
    doneNote.textContent = "";
    backEdit.hidden = true;
    goStep(3);
    try { goReserve.focus({ preventScroll: true }); } catch (e) {}
  }

  function showFallback(data, copied) {
    step3El.classList.remove("is-success");
    step3El.classList.add("is-fallback");
    doneIc.innerHTML = ICON_PHONE_LG;
    doneTitle.textContent = "방문예약 접수 연결이 원활하지 않습니다.";
    doneSub.textContent = copied
      ? "선택하신 방문 일정이 클립보드에 자동으로 복사되었습니다. 아래 버튼으로 전화 연결 후 말씀해 주시면 방문예약을 도와드립니다."
      : "아래 버튼으로 전화 연결 후, 선택하신 일정과 성함·연락처를 말씀해 주시면 방문예약을 도와드립니다.";
    fillSummary(data);
    goReserve.innerHTML = ICON_PHONE + "전화로 방문예약 · " + TEL_TEXT;
    goReserve.setAttribute("href", TEL_HREF);
    retryBtn.hidden = false;
    doneNote.hidden = false;
    doneNote.textContent = "잠시 후 다시 시도하시거나, 전화로 바로 예약해 주세요.";
    backEdit.hidden = false;
    goStep(3);
    try { goReserve.focus({ preventScroll: true }); } catch (e) {}
  }

  function fail(msg, fieldEl, focusEl) {
    errEl.textContent = msg;
    if (fieldEl) fieldEl.classList.add("err");
    if (focusEl && focusEl.focus) { try { focusEl.focus(); } catch (e) {} }
  }

  function copyText(text) {
    return new Promise(function (resolve) {
      var fallback = function () {
        var ok = false;
        try {
          var ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
          document.body.appendChild(ta);
          ta.select();
          ta.setSelectionRange(0, text.length);
          ok = document.execCommand("copy");
          document.body.removeChild(ta);
        } catch (e) { ok = false; }
        resolve(ok);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { resolve(true); }, fallback);
      } else fallback();
    });
  }

  function buildPayload(data) {
    return {
      "단지명": COMPLEX_NAME,
      "방문 희망일": fmtShortDate(data.date),
      "방문 희망시간": data.time,
      "예약자 성함": data.name,
      "연락처": data.phone,
      "_subject": FORM_SUBJECT,
      "_template": "table",
      "_captcha": "false",
      "_honey": honeyInput ? honeyInput.value : ""
    };
  }

  function submitVisit() {
    if (submitting) return;
    errEl.textContent = "";
    [nameField, phoneField].forEach(function (f) { f.classList.remove("err"); });
    var name = nameInput.value.trim();
    var digits = phoneInput.value.replace(/\D/g, "");
    if (name.length < 1) { fail("예약자 성함을 입력해 주세요.", nameField, nameInput); return; }
    if (digits.length < 9 || digits.length > 11 || digits.charAt(0) !== "0") { fail("휴대폰 번호를 정확히 입력해 주세요. (예: 010-1234-5678)", phoneField, phoneInput); return; }
    if (!agreeInput.checked) { fail("방문 상담 안내를 위한 개인정보 수집·이용에 동의해 주세요.", null, agreeInput); return; }
    if (!selDate || !selTime) { goStep(1); return; }

    var data = { name: name, phone: phoneInput.value, date: selDate, time: selTime };
    var copyStr = [
      "[천안 휴먼빌 퍼스트시티 모델하우스 사전 방문 예약]",
      "방문 희망일: " + fmtShortDate(data.date),
      "방문 희망시간: " + data.time,
      "예약자 성함: " + data.name,
      "연락처: " + data.phone
    ].join("\n");
    lastCopyStr = copyStr;
    var payload = buildPayload(data);
    /* 클립보드 복사는 사용자 제스처(제출 클릭) 안에서 바로 시작해 두고, 전송 실패 시 폴백 안내에 사용 */
    var copiedPromise = copyText(copyStr);
    setSubmitting(true);

    var finished = false;
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 15000) : null;
    function finish(ok) {
      if (finished) return;
      finished = true;
      if (timer) clearTimeout(timer);
      setSubmitting(false);
      if (ok) {
        showSuccess(data);
      } else {
        copiedPromise.then(function (copied) { showFallback(data, copied); });
      }
    }

    try {
      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (res) {
        return res.json().catch(function () { return null; }).then(function (json) {
          var good = !!(res.ok && json && (json.success === true || json.success === "true"));
          finish(good);
        });
      }).catch(function () {
        finish(false);
      });
    } catch (e) {
      finish(false);
    }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    submitVisit();
  });

  retryBtn.addEventListener("click", function () {
    submitVisit();
  });

  backEdit.addEventListener("click", function () {
    goStep(1);
  });

  buildTimeButtons();
  renderCal();
  updateStep1State();
  goStep(1);

  greet();
})();
