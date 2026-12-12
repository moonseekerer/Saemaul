// App.jsx / AuthModal / UserListModal / UserProfileModal / GupanjangModal 전용 번역 리소스.
// src/i18n.js의 resources에 ko/en 각각 병합해서 사용한다.
// 주의: 뱃지·칭호·목업 주민 이름은 DB에 저장되는 한국어 값이 원본이며,
// 여기서는 표시용 번역만 제공한다 (컴포넌트의 매핑 상수가 연결).
export default {
  ko: {
    app: {
      loginFailed: "로그인에 실패했습니다.",
      kakaoShareSetup: "카카오톡 공유를 위해 설정이 필요합니다.",
      kakaoShareButton: "구경가기 👀",
      logout: "로그아웃",
      feedbackLink: "의견 피드백 제안",
      kakaoShare: "카카오 공유",
      youtubeChannel: "YouTube 채널",
      copyrightNames: "Copyright by 권도경, 박문식, 윤서윤, 영남대학교",
      partners: {
        dept: "영남대학교 국제개발새마을학과",
        psps: "영남대학교 박정희새마을대학원",
        unesco: "유네스코한국위원회",
        foundation: "새마을재단",
        center: "새마을운동중앙회"
      },
      spiritMap: {
        badge: "마을 RPG 모드",
        title: "마을 탐색 지도",
        subtitle: "마을을 조작해 직접 탐색하며 수해 복구와 공터 가꾸기 등 12개의 주민 공동 협력 이벤트를 직접 마주하고 해결해보세요!",
        controlsTitle: "캐릭터 이동 조작법",
        or: "또는",
        controlsDesc: "키보드를 이용해 상하좌우 자유롭게 흙길과 다리를 지나 마을을 돌아다닐 수 있습니다.",
        questTitle: "퀘스트 진행 방식",
        questDescPre: "마을 곳곳에 반짝이는 황색 ",
        questSign: "❗ 표지판(퀘스트 지점)",
        questDescPost: "에 다가가 몸으로 접촉하면 이벤트 팝업이 활성화됩니다. 질문에 답하여 주민의 협동력을 모아주세요!",
        mobileTitle: "모바일 지원",
        mobileDescPre: "스마트폰이나 태블릿 등 모바일 기기로 접속 시, 우측 하단에 생성되는 ",
        mobileDpad: "가상 D-Pad 버튼",
        mobileDescPost: "을 통해 손쉬운 화면 터치 조작이 가능합니다."
      },
      feedbackBanner: {
        title: "더 나은 새마을-SDGs 플랫폼을 위해",
        desc: "오타 발견 제안, 신규 기능 건의, 사용 소감 등 어떠한 의견이라도 좋습니다. 비공개 제안 기능도 함께 지원하며, 남겨주신 소중한 건의는 플랫폼 발전의 큰 밑거름이 됩니다.",
        cta: "주민 의견 남기기"
      },
      notFound: {
        title: "페이지를 찾을 수 없습니다",
        desc: "요청하신 페이지가 존재하지 않거나 주소가 변경되었습니다.",
        home: "홈으로 이동"
      }
    },
    contact: {
      title: "Contact Us",
      subtitle: "Global Saemaul-SDGs 플랫폼 제작팀을 소개합니다.",
      hint: "카드를 클릭하여 상세 프로필과 전문 이력을 확인하실 수 있습니다.",
      deptName: "영남대학교 국제개발새마을학과",
      address: "주소: 경상북도 경산시 대학로 280 (영남대학교)",
      phone: "전화",
      homepage: "학과 홈페이지",
      yearLabel: "학년/번",
      email: "이메일",
      leaderBadge: "팀장",
      mainActivities: "대표 활동",
      moreCount: "+ {{count}}개 더보기"
    },
    profile: {
      members: "구성원",
      introTitle: "프로필 소개",
      educationTitle: "학력 사항",
      activitiesTitle: "경력 및 주요 활동",
      projectsTitle: "연구개발과제",
      agency: "전담기관",
      projectName: "연구개발과제명",
      projectPeriod: "연구개발기간(참여한 기간)",
      defaultIntro: "{{name}} {{role}}은 영남대학교 {{dept}}의 우수 인재로서, 다양한 글로벌 개발협력 및 사회혁신 프로젝트를 통해 지속 가능한 발전 목표(SDGs) 실현에 앞장서고 있습니다."
    },
    team: {
      kwon: {
        name: "권도경",
        role: "팀장",
        dept: "국제개발새마을학과",
        year: "3학년",
        activities: [
          { period: "2025 ~ 2026", desc: "포스코비욘드 18기 (인도네시아 현지 사회문제 해결 프로젝트)" },
          { period: "2024 ~ 2025", desc: "굿네이버스 한빛 7-8기 유아 성폭력예방인형극단 (우수활동팀)" },
          { period: "2025", desc: "대구국제개발협력센터 베트남 해외 교육봉사 프로그램 기획/활동" },
          { period: "2025", desc: "대꾸오다 4기 ODA 홍보 콘텐츠 기획 및 전문가 교육 캠페인" },
          { period: "2025", desc: "YU&EYE 학생 모니터링단 교육혁신 제안 활동 (장려상 수상)" },
          { period: "2024", desc: "산격종합사회복지관 온마을어울림축제 대학생 기획단 운영" },
          { period: "2025", desc: "2026대구세계마스터즈육상경기대회 대학생 홍보단 (대회 및 SDGs 홍보)" },
          { period: "2025", desc: "제16기 사회리더 대학생 멘토링 멘티" }
        ],
        education: [
          { period: "2024.3 ~ 현재", desc: "영남대학교 국제개발새마을학과 재학 (3학년)" }
        ]
      },
      yoon: {
        name: "윤서윤",
        role: "팀원",
        dept: "국제개발새마을학과",
        year: "2학년",
        activities: [],
        education: [
          { period: "2025.3 ~ 현재", desc: "영남대학교 국제개발새마을학과 재학 (2학년)" }
        ]
      },
      park: {
        name: "박문식",
        role: "팀원",
        dept: "새마을국제개발학과",
        year: "박사1기",
        intro: "박문식 팀원은 학술적 전문성과 글로벌 현장 실무 경험을 겸비한 국제개발협력 전문가입니다. 에티오피아 섬유 테크노파크 조성 지원사업, 우즈베키스탄 IT Park PMC 사업 등 공적개발원조(ODA) 프로젝트를 성공적으로 이끌며 개발도상국의 산업 경쟁력 강화와 SDGs 달성에 앞장서고 있습니다. 특히 우즈베키스탄 IT Park PMC 사업을 탁월하게 수행하여 2025년 KOICA 이사장 명의 감사패(우수 파트너상)를 수상하며 사업 관리 및 실무 기획 역량을 공식 인정받았습니다. 미얀마, 라오스, 인도네시아 등 다양한 현장에서 쌓아온 깊은 통찰력을 바탕으로 실효성 있는 글로벌 상생 협력을 실천하고 있습니다.",
        activities: [
          { period: "2023.07 ~ 현재", desc: "경북테크노파크 글로벌협력실 전임연구원 (국제개발협력 사업 기획/실무)", expandable: true },
          { period: "2025", desc: "우즈베키스탄 IT Park PMC 사업 우수 수행 공로 KOICA 이사장 감사패(우수 파트너상) 수상" },
          { period: "2019", desc: "영국 사회적기업(Social Enterprise) 현지 조사 연구" },
          { period: "2018", desc: "LG전자 CSR Field Study (미얀마 현지 필드 스터디)" },
          { period: "2018", desc: "현대자동차 해피무브 글로벌 청년봉사단 18기 (라오스 지역 봉사)" },
          { period: "2017", desc: "인도네시아 국제개발협력 실무 인턴십 활동" },
          { period: "2017", desc: "베트남국립농업대학(VNUA) 대학교류 및 해외새마을운동 현장 견학" },
          { period: "2017", desc: "경상북도 대학생 새마을 해외봉사단 (키르기즈스탄)" },
          { period: "2016 ~ 2018", desc: "필리핀 Enderun Colleges 등 주요 대학 교류 및 대외 활동" }
        ],
        education: [
          { period: "2026.03 ~ 현재", desc: "영남대학교 대학원 새마을국제개발학과 박사과정 재학" },
          { period: "2020.03 ~ 2026.02", desc: "영남대학교 대학원 새마을국제개발학 석사 졸업" },
          { period: "2016.03 ~ 2020.02", desc: "영남대학교 새마을국제개발학 학사 졸업" }
        ],
        projects: [
          { agency: "산업부(KIAT)", title: "에티오피아 섬유테크노파크 조성 지원사업", period: "18.06.01~23.12.31(23.07.01~23.12.31)" },
          { agency: "산업부(KIAT)", title: "개도국 섬유분야 생산현장 애로기술지도(타지키스탄)", period: "21.05.01~23.12.31(23.07.01~23.12.31)" },
          { agency: "산업부(KIAT)", title: "개도국 섬유분야 생산현장 애로기술지도(캄보디아)", period: "21.05.01~23.12.31(23.07.01~23.12.31)" },
          { agency: "외교통상부(KOICA)", title: "우즈베키스탄 IT Park 지속성장한 성장을 위한 기반조성 및 역량강화", period: "21.10.01~25.12.31(24.03.01~25.12.31)" },
          { agency: "산업부(KIAT)", title: "엘살바도르 디지털전환분야현장 애로기술지도", period: "23.05.01~27.12.31(23.07.01~27.12.31)" },
          { agency: "산업부(KIAT)", title: "과테말라 섬유 TASK센터 조성 지원", period: "24.05.01~27.12.31(24.05.01~27.12.31)" },
          { agency: "경상북도", title: "2024 경상북도 과테말라 기계전 및 판촉전", period: "24.03.01~24.12.31(24.03.01~24.12.31)" }
        ],
        footprint: {
          "아시아": ["한국", "우즈베키스탄", "타지키스탄", "캄보디아", "미얀마", "베트남", "인도네시아", "필리핀", "라오스", "키르기스스탄", "말레이시아", "싱가포르", "일본", "중국", "카자흐스탄", "태국", "튀르키예", "홍콩", "마카오"],
          "유럽": ["영국", "네덜란드", "오스트리아", "러시아", "헝가리", "덴마크", "체코"],
          "아메리카": ["과테말라", "미국", "캐나다"],
          "오세아니아": ["호주", "피지"],
          "아프리카": ["에티오피아"]
        }
      }
    },
    privacy: {
      title: "개인정보 처리방침",
      notice: "",
      intro: "Global Saemaul-SDGs 플랫폼(이하 \"플랫폼\")은 영남대학교 국제개발새마을학과와 관련된 교육·연구 목적의 플랫폼으로, 「개인정보 보호법」 등 관련 법령을 준수하며 이용자의 개인정보를 보호하기 위해 다음과 같이 개인정보 처리방침을 수립·공개합니다.",
      sections: [
        {
          heading: "1. 수집하는 개인정보 항목 및 수집 목적",
          blocks: [
            { type: "list", items: [
              { label: "회원 가입·로그인:", text: "이메일 주소, 비밀번호(암호화 저장), 닉네임 — 본인 확인, 계정 관리, 서비스 제공" },
              { label: "소셜 로그인(구글·페이스북):", text: "이메일 주소, 닉네임, 프로필 사진 — 간편 가입 및 프로필 연동" },
              { label: "서비스 이용 과정:", text: "작성 글·댓글, 출석 기록, 포인트 획득·사용 이력, 팔로우 관계, 챗봇 대화 내용 — 커뮤니티 운영, 기여 시스템 운영, 서비스 개선" },
              { label: "자동 수집:", text: "접속 로그, 쿠키, 기기·브라우저 정보 — 서비스 안정성 확보, 이용 통계" }
            ] },
            { type: "p", text: "플랫폼은 목적 달성에 필요한 최소한의 개인정보만 수집하며, 민감정보는 수집하지 않습니다." }
          ]
        },
        {
          heading: "2. 개인정보의 보유 및 이용 기간",
          blocks: [
            { type: "list", items: [
              { text: "회원 정보: 회원 탈퇴 시까지. 탈퇴 시 지체 없이 파기합니다." },
              { text: "게시물·댓글: 이용자가 삭제하거나 탈퇴할 때까지. 다만 다른 이용자의 정상적인 서비스 이용을 위해 필요한 경우 닉네임을 익명 처리한 형태로 남을 수 있습니다." },
              { text: "관계 법령에 따라 보존이 필요한 경우 해당 법령에서 정한 기간 동안 보관합니다." }
            ] }
          ]
        },
        {
          heading: "3. 개인정보의 제3자 제공",
          blocks: [
            { type: "p", text: "플랫폼은 이용자의 동의 없이 개인정보를 제3자에게 제공하지 않습니다. 다만 법령에 근거가 있거나 수사기관의 적법한 요청이 있는 경우는 예외로 합니다." }
          ]
        },
        {
          heading: "4. 개인정보 처리의 위탁",
          blocks: [
            { type: "p", text: "플랫폼은 서비스 운영을 위해 아래 업체에 개인정보 처리를 위탁할 수 있으며, 위탁 시 관련 법령에 따라 안전하게 관리되도록 합니다." },
            { type: "list", items: [
              { text: "Google (Firebase): 회원 인증, 데이터베이스, 호스팅" },
              { text: "AI 서비스 제공업체: 챗봇 답변 생성, 게시물 번역 기능 제공 (입력 내용이 해당 업체로 전송될 수 있습니다)" }
            ] }
          ]
        },
        {
          heading: "5. 이용자의 권리와 행사 방법",
          blocks: [
            { type: "p", text: "이용자는 언제든지 자신의 개인정보에 대한 열람·정정·삭제·처리정지를 요구할 수 있으며, 회원 탈퇴를 통해 개인정보 삭제를 요청할 수 있습니다. 권리 행사는 플랫폼 내 마이페이지 기능 또는 아래 연락처를 통해 하실 수 있으며, 플랫폼은 지체 없이 조치합니다. 만 14세 미만 아동은 법정대리인의 동의가 있어야 가입할 수 있습니다." }
          ]
        },
        {
          heading: "6. 쿠키의 사용",
          blocks: [
            { type: "p", text: "플랫폼은 로그인 상태 유지, 언어 설정 저장, 이용 통계 등을 위해 쿠키와 브라우저 저장소(localStorage)를 사용할 수 있습니다. 이용자는 브라우저 설정을 통해 쿠키 저장을 거부할 수 있으나, 이 경우 일부 기능 이용이 제한될 수 있습니다." }
          ]
        },
        {
          heading: "7. 개인정보의 안전성 확보 조치",
          blocks: [
            { type: "list", items: [
              { text: "비밀번호는 복호화가 불가능한 방식으로 암호화하여 저장합니다." },
              { text: "데이터 전송 구간은 SSL/TLS로 암호화합니다." },
              { text: "개인정보에 대한 접근 권한을 운영에 필요한 최소 인원으로 제한합니다." }
            ] }
          ]
        },
        {
          heading: "8. 개인정보 보호책임자 및 문의",
          blocks: [
            { type: "list", items: [
              { text: "담당: 영남대학교 국제개발새마을학과 (플랫폼 운영팀)" },
              { text: "전화: 053-810-2680" },
              { text: "주소: 경상북도 경산시 대학로 280 영남대학교" }
            ] },
            { type: "p", text: "개인정보 침해에 대한 신고·상담은 개인정보침해신고센터(privacy.kisa.or.kr, 국번 없이 118) 등을 이용하실 수 있습니다." }
          ]
        },
        {
          heading: "9. 처리방침의 변경",
          blocks: [
            { type: "p", text: "본 방침이 변경되는 경우 플랫폼 내 공지를 통해 변경 내용과 시행일을 안내합니다." }
          ]
        }
      ],
      effectiveDate: "시행일: 2026년 12월 12일"
    },
    terms: {
      title: "이용약관",
      notice: "",
      intro: "본 약관은 영남대학교 국제개발새마을학과와 관련된 교육·연구 목적의 Global Saemaul-SDGs 플랫폼(이하 \"플랫폼\")이 제공하는 서비스의 이용 조건과 절차, 플랫폼과 이용자의 권리·의무를 규정합니다.",
      sections: [
        {
          heading: "1. 서비스의 내용",
          blocks: [
            { type: "p", text: "플랫폼은 새마을운동·SDGs 관련 디지털 아카이브(e북, 영상), 지식 허브, 커뮤니티, AI 챗봇, 번역 기능, 리더십 테스트 등 교육·연구 목적의 서비스를 제공합니다. 서비스 내용은 운영 사정에 따라 변경·중단될 수 있으며, 중요한 변경은 사전에 공지합니다." }
          ]
        },
        {
          heading: "2. 회원 가입과 계정 관리",
          blocks: [
            { type: "list", items: [
              { text: "이용자는 이메일 또는 소셜 로그인으로 가입할 수 있으며, 정확한 정보를 제공해야 합니다." },
              { text: "계정과 비밀번호의 관리 책임은 이용자에게 있으며, 타인에게 양도·대여할 수 없습니다." },
              { text: "만 14세 미만 아동은 법정대리인의 동의를 받아야 가입할 수 있습니다." },
              { text: "이용자는 언제든지 탈퇴할 수 있으며, 탈퇴 시 개인정보는 개인정보 처리방침에 따라 처리됩니다." }
            ] }
          ]
        },
        {
          heading: "3. 이용자의 의무와 금지 행위",
          blocks: [
            { type: "list", items: [
              { text: "타인의 개인정보·계정을 도용하거나 허위 정보를 등록하는 행위" },
              { text: "타인을 모독·비방하거나 명예를 훼손하는 게시물 작성" },
              { text: "스팸, 불법 광고, 저작권 등 타인의 권리를 침해하는 게시물 작성" },
              { text: "서비스의 정상적인 운영을 방해하는 행위(자동화 프로그램 악용, 시스템 부정 접근 등)" },
              { text: "관련 법령과 공공질서·미풍양속에 반하는 행위" }
            ] },
            { type: "p", text: "플랫폼은 위 행위가 확인된 게시물을 삭제하거나, 사전 통지 후 이용을 제한할 수 있습니다. 긴급한 경우 먼저 조치한 뒤 사후에 안내할 수 있습니다." }
          ]
        },
        {
          heading: "4. 게시물의 권리와 관리",
          blocks: [
            { type: "list", items: [
              { text: "이용자가 작성한 게시물의 저작권은 작성자에게 있습니다." },
              { text: "이용자는 플랫폼이 서비스 운영·홍보·연구 목적 범위에서 게시물을 이용할 수 있도록 허락한 것으로 봅니다." },
              { text: "플랫폼이 제공하는 아카이브 콘텐츠와 디자인 등의 권리는 플랫폼 또는 원 권리자에게 있으며, 상업적 목적으로 무단 전재·배포할 수 없습니다." }
            ] }
          ]
        },
        {
          heading: "5. 기여 포인트",
          blocks: [
            { type: "list", items: [
              { text: "출석, 게시물 작성 등 플랫폼 활동을 통해 기여 포인트를 적립할 수 있습니다." },
              { text: "포인트는 플랫폼 내부 기능(뱃지, 칭호 등)에서만 사용 가능하며 현금이나 재화로 환급·교환되지 않습니다." },
              { text: "부정한 방법으로 취득한 포인트는 회수될 수 있으며, 서비스 종료 시 포인트는 소멸합니다." }
            ] }
          ]
        },
        {
          heading: "6. AI 기능에 대한 안내",
          blocks: [
            { type: "p", text: "챗봇 답변과 자동 번역은 AI가 생성한 결과로, 정확성과 완전성을 보장하지 않습니다. 중요한 의사결정에는 원문과 공식 자료를 함께 확인하시기 바랍니다. 입력한 내용이 답변·번역 생성을 위해 외부 AI 서비스로 전송될 수 있으며, 민감한 개인정보는 입력하지 마시기 바랍니다." }
          ]
        },
        {
          heading: "7. 책임의 제한",
          blocks: [
            { type: "p", text: "플랫폼은 교육·연구 목적의 비영리 서비스로, 천재지변 등 불가항력이나 이용자의 귀책 사유로 발생한 손해에 대해 책임을 지지 않습니다. 다만 플랫폼의 고의 또는 중대한 과실로 인한 손해는 관련 법령에 따릅니다." }
          ]
        },
        {
          heading: "8. 약관의 변경과 준거법",
          blocks: [
            { type: "p", text: "본 약관이 변경되는 경우 플랫폼 내 공지를 통해 변경 내용과 시행일을 안내합니다. 본 약관은 대한민국 법령에 따라 해석되며, 분쟁이 발생한 경우 관련 법령이 정한 절차에 따릅니다." }
          ]
        }
      ],
      effectiveDate: "시행일: 2026년 12월 12일"
    },
    auth: {
      loginTitle: "로그인",
      signupTitle: "주민 등록 (회원가입)",
      nicknameTitle: "익명 닉네임 설정",
      loginSubtitle: "새마을 주민 계정으로 접속해 보세요.",
      signupSubtitle: "주민이 되어 마을 기여도를 쌓아보세요.",
      nicknameSubtitle: "주민 명부에 노출될 닉네임을 설정해 주세요.",
      loginTab: "로그인",
      signupTab: "주민 등록",
      emailLabel: "이메일 주소",
      passwordLabel: "비밀번호",
      passwordMinLabel: "비밀번호 (6자 이상)",
      confirmPasswordLabel: "비밀번호 재확인",
      nicknameLabel: "주민 대표 닉네임",
      nicknamePlaceholder: "주민명부 노출용 (2~10자)",
      nicknameInputPlaceholder: "닉네임 입력 (2~10자)",
      nicknameWarning: "⚠️ 소셜명(실명) 노출이 우려되면 꼭 고유 닉네임으로 설정하세요.",
      loginSubmit: "로그인 완료",
      signupSubmit: "주민 가입 승인 신청",
      nicknameSubmit: "설정 완료 및 주민 등록",
      googleNotice: "구글 계정 연동을 완료했습니다! 실명 노출을 원치 않으시면, 아래 주민 명부에 등록할 **대표 닉네임**을 지정해 주세요.",
      socialLogin: "간편 연동 로그인",
      googleStart: "Google 계정으로 시작하기",
      loginSuccessUnverified: "로그인되었습니다! (주의: 이메일 인증이 완료되지 않았습니다. 인증번호가 아닌 발송된 [인증 메일의 링크]를 클릭해야 완료됩니다. 메일이 오지 않았다면 스팸 메일함을 꼭 확인해 주세요.)",
      loginSuccess: "로그인에 성공했습니다!",
      googleLoginSuccess: "성공적으로 로그인되었습니다!",
      signupSuccess: "회원가입에 성공했습니다! 입력하신 이메일로 인증 메일이 발송되었습니다. [메일함에 도착한 링크]를 클릭하면 인증이 완료됩니다. 메일이 보이지 않을 경우 반드시 스팸 메일함을 확인해 주세요.",
      nicknameSuccess: "닉네임 설정이 완료되어 가입이 성공적으로 완료되었습니다! 🌱",
      errInvalidCredential: "이메일 혹은 비밀번호가 일치하지 않습니다.",
      errInvalidEmail: "유효하지 않은 이메일 형식입니다.",
      errLoginFailed: "로그인에 실패했습니다.",
      errPasswordMismatch: "비밀번호가 일치하지 않습니다.",
      errNicknameLength: "닉네임은 2자 이상 10자 이하로 입력해 주세요.",
      errEmailInUse: "이미 사용 중인 이메일 주소입니다.",
      errWeakPassword: "비밀번호는 최소 6자 이상이어야 합니다.",
      errSignupFailed: "회원가입에 실패했습니다.",
      errGoogleLoginFailed: "구글 로그인에 실패했습니다.",
      errNicknameFailed: "닉네임 설정 중 오류가 발생했습니다."
    },
    residents: {
      title: "새마을 주민 명부",
      subtitle: "자랑스러운 기여 랭킹과 이웃 주민들을 찾아보세요.",
      searchPlaceholderWithEmail: "이웃 주민 이름 또는 이메일 검색...",
      searchPlaceholder: "이웃 주민 이름 검색...",
      sortRanking: "기여도 랭킹",
      sortFollowers: "인기 주민",
      sortNewest: "신규 가입",
      loading: "주민들 명단을 읽어오는 중...",
      empty: "조건에 부합하는 주민이 없습니다.",
      anonymous: "익명의 주민",
      private: "비공개",
      followers: "{{count}} 팔로워"
    },
    userProfile: {
      header: "주민 인적사항",
      loading: "주민 대장 열람 중...",
      notFound: "가입되지 않았거나 프로필이 존재하지 않는 주민입니다.",
      save: "저장",
      cancel: "취소",
      editNicknameTitle: "닉네임 변경 (변경권 필요)",
      admin: "관리자",
      adminViewMode: "관리자 열람 모드",
      privateTitle: "비공개 프로필",
      privateDesc: "해당 회원이 프로필을 비공개로 설정하였습니다. 정보 보호를 위해 열람이 제한됩니다.",
      following: "팔로잉 중",
      follow: "팔로우",
      followAction: "팔로우 하기",
      back: "← 뒤로",
      followersList: "팔로워 주민 명단",
      followingList: "팔로잉 주민 명단",
      totalCount: "총 {{count}}명",
      listLoading: "명단 불러오는 중...",
      listEmpty: "등록된 이웃 주민이 없습니다.",
      posts: "게시글",
      followers: "팔로워",
      followingLabel: "팔로잉",
      followersTitle: "팔로워 명단 조회",
      followingTitle: "팔로잉 명단 조회",
      pointsHeld: "보유 기여 포인트",
      pointsTotal: "누적 획득 포인트",
      attendance: "누적 출석 횟수",
      attendanceUnit: "{{count}}회",
      approvedFixes: "오독 정정 승인 건수",
      approvedFixesUnit: "{{count}}건",
      titlesOwned: "획득한 칭호",
      visibilitySetting: "프로필 타인 공개 설정",
      adminAdjustTitle: "관리자 포인트 조정",
      givePoints: "포인트 지급",
      takePoints: "포인트 회수",
      pointsPlaceholder: "포인트 (P)",
      reasonPlaceholder: "사유 (선택)",
      giveSubmit: "+{{amount}} P 지급하기",
      takeSubmit: "-{{amount}} P 회수하기",
      alertTicketNeeded: "닉네임을 변경하려면 구판장 잡화점에서 닉네임 변경권(50 P)을 먼저 구매하셔야 합니다. 🏪",
      alertEnterNickname: "닉네임을 입력해 주세요.",
      alertNicknameLength: "닉네임은 2자 이상 10자 이하로 입력해야 합니다.",
      alertNicknameChanged: "닉네임이 성공적으로 변경되었습니다! 🎫",
      alertNicknameFailed: "닉네임 변경에 실패했습니다.",
      alertFollowRequired: "이웃 주민을 팔로우하거나 팔로잉을 맺어야 팔로우/팔로워 목록을 볼 수 있습니다. 🤝",
      alertListFailed: "목록을 불러오는 중 오류가 발생했습니다.",
      alertLoginRequired: "로그인이 필요합니다.",
      alertFollowFailed: "팔로우 처리 중 에러가 발생했습니다.",
      alertVisibilityFailed: "프로필 공개 상태 변경에 실패했습니다.",
      alertInvalidPoints: "유효한 포인트를 입력해 주세요. (양수)",
      defaultGiveReason: "관리자 포인트 지급",
      defaultTakeReason: "관리자 포인트 회수",
      alertAdjustDone: "✅ {{name}}님에게 {{amount}} P 처리 완료!",
      alertError: "오류: {{message}}"
    },
    gupanjang: {
      title: "새마을 구판장",
      subtitle: "땀 흘려 모은 기여 포인트로 칭호와 뱃지를 획득하세요.",
      myPoints: "내 보유 기여 포인트:",
      shopTab: "뱃지 구매",
      titleTab: "칭호 장착",
      owned: "보유 중",
      locked: "잠김",
      free: "무료",
      prerequisite: "선행 뱃지: {{name}} 뱃지 필요",
      prerequisiteShort: "{{name}} 필요",
      claimNow: "즉시 획득",
      buy: "구매하기",
      generalStore: "구판장 잡화점 (소모품)",
      nicknameTicket: "주민 닉네임 변경권",
      ticketOwned: "보유: {{count}}개",
      ticketDesc: "이웃 주민 명부나 커뮤니티에 표시될 닉네임을 1회 변경할 수 있는 주민권입니다.",
      currentTitle: "현재 장착 중인 대표 칭호:",
      leaderTitle: "지도자 칭호",
      equipped: "장착됨",
      equip: "장착하기",
      badgeTitleDesc: "{{name}} 보유자에게 부여되는 정식 지도자 직책",
      badgeTitleHint: "구판장 상점에서 [{{name}}] 구매 시 해금",
      alertLoginRequired: "로그인이 필요한 서비스입니다.",
      alertNotEnoughPoints: "포인트가 부족합니다. 출석체크나 글 작성 등을 통해 포인트를 더 모아보세요!",
      alertBadgeBought: "🎉 [{{name}}] 구매가 완료되었습니다! 장착 탭에서 해당 지도자 칭호를 장착해보세요.",
      alertBuyFailed: "구매 처리 중 에러가 발생했습니다.",
      alertEquipFailed: "칭호 장착 중 에러가 발생했습니다.",
      alertTicketBought: "🎫 닉네임 변경권 구매가 완료되었습니다!"
    },
    badges: {
      basic: { name: "기초 새마을 뱃지", short: "기초", title: "[기초] 새마을지도자", description: "기본으로 주어지는 기초 단계 지도자 뱃지" },
      selfHelp: { name: "자조 새마을 뱃지", short: "자조", title: "[자조] 새마을지도자", description: "자조 정신을 발휘하는 단계의 지도자 뱃지" },
      selfReliance: { name: "자립 새마을 뱃지", short: "자립", title: "[자립] 새마을지도자", description: "스스로 일어서는 자립 단계의 지도자 뱃지" },
      selfManagement: { name: "자영 새마을 뱃지", short: "자영", title: "[자영] 새마을지도자", description: "마을을 주도적으로 경영하는 자영 단계 지도자 뱃지" },
      welfare: { name: "복지 새마을 뱃지", short: "복지", title: "[복지] 새마을지도자", description: "함께 잘사는 복지 사회를 구현한 영예로운 뱃지" }
    },
    titles: {
      sprout: { name: "새마을 새싹", description: "새마을운동 아카이브에 첫발을 디딘 주민", hint: "가입 시 자동 지급" },
      dawnRiser: { name: "아침을 깨우는 자", description: "부지런히 아침을 열며 출석을 이어가는 분", hint: "누적 출석 7회 달성" },
      dawnStars: { name: "백만 송이 새벽별", description: "마을의 어둠을 밝히는 성실함의 상징", hint: "누적 출석 30회 달성" },
      spokesperson: { name: "마을 대변인", description: "이웃과의 소통에 첫걸음을 뗀 대변인", hint: "첫 글 또는 첫 댓글 작성" },
      warmNeighbor: { name: "따뜻한 이웃", description: "마을 주민들에게 따뜻한 호응을 받는 분", hint: "내가 쓴 글/댓글 총 좋아요 10개 획득" },
      pride: { name: "마을의 자랑", description: "새마을 공동체의 중심이 된 최고 인기 지도자", hint: "내가 쓴 글/댓글 총 좋아요 30개 획득" },
      recordRestorer: { name: "기록 복원가", description: "잃어버린 새마을 기록을 최초 복원한 주민", hint: "오독 정정 최종 승인 1회 달성" },
      historyEditor: { name: "역사 편찬위원", description: "지속적으로 자료를 올바르게 고치는 편집가", hint: "오독 정정 최종 승인 5회 달성" },
      eyeOfSaemaul: { name: "새마을의 눈", description: "역사를 바로 세우는 데 크게 기여한 지식의 감시자", hint: "오독 정정 최종 승인 15회 달성" }
    },
    mockNames: {
      mock_laos_leader: "해외지역 청년지도자",
      mock_gumi_leader: "구미지역 청년지도자",
      mock_hope_member: "희망지역 부녀회원"
    }
  },
  en: {
    app: {
      loginFailed: "Login failed.",
      kakaoShareSetup: "KakaoTalk sharing is not set up yet.",
      kakaoShareButton: "Take a look 👀",
      logout: "Logout",
      feedbackLink: "Suggest Feedback",
      kakaoShare: "Share on Kakao",
      youtubeChannel: "YouTube channel",
      copyrightNames: "Copyright by Dogyeong Kwon, Munsik Park, Seoyun Yoon, Yeungnam University",
      partners: {
        dept: "Dept. of International Development & Saemaul, Yeungnam University",
        psps: "Park Chung Hee School of Policy and Saemaul, Yeungnam University",
        unesco: "Korean National Commission for UNESCO",
        foundation: "Saemaul Foundation",
        center: "Saemaul Undong Center"
      },
      spiritMap: {
        badge: "Village RPG Mode",
        title: "Village Exploration Map",
        subtitle: "Explore the village yourself and take on 12 cooperative events with fellow residents, from flood recovery to clearing vacant lots!",
        controlsTitle: "Movement Controls",
        or: "or",
        controlsDesc: "Use the keyboard to move freely along dirt paths and bridges around the village.",
        questTitle: "How Quests Work",
        questDescPre: "Walk up to a sparkling yellow ",
        questSign: "❗ sign (quest point)",
        questDescPost: " and touch it to open the event popup. Answer the questions to gather the residents' cooperation!",
        mobileTitle: "Mobile Support",
        mobileDescPre: "On a smartphone or tablet, use the ",
        mobileDpad: "virtual D-Pad",
        mobileDescPost: " at the bottom right for easy touch controls."
      },
      feedbackBanner: {
        title: "Help Us Build a Better Saemaul-SDGs Platform",
        desc: "Typos, feature ideas, impressions — any feedback is welcome. Private suggestions are supported too, and every note helps the platform grow.",
        cta: "Leave Feedback"
      },
      notFound: {
        title: "Page Not Found",
        desc: "The page you requested does not exist or has moved.",
        home: "Go to Home"
      }
    },
    contact: {
      title: "Contact Us",
      subtitle: "Meet the team behind the Global Saemaul-SDGs Platform.",
      hint: "Click a card to see the full profile and experience.",
      deptName: "Dept. of International Development & Saemaul, Yeungnam University",
      address: "Address: 280 Daehak-ro, Gyeongsan, Gyeongsangbuk-do (Yeungnam University)",
      phone: "Phone",
      homepage: "Department website",
      yearLabel: "Year / ID",
      email: "Email",
      leaderBadge: "Team Leader",
      mainActivities: "Key Activities",
      moreCount: "+ {{count}} more"
    },
    profile: {
      members: "Team",
      introTitle: "Profile",
      educationTitle: "Education",
      activitiesTitle: "Career & Key Activities",
      projectsTitle: "R&D Projects",
      agency: "Agency",
      projectName: "Project",
      projectPeriod: "Period (participation)",
      defaultIntro: "{{name}}, {{role}}, is a standout member of Yeungnam University's {{dept}}, advancing the Sustainable Development Goals (SDGs) through global development cooperation and social innovation projects."
    },
    team: {
      kwon: {
        name: "Dogyeong Kwon",
        role: "Team Leader",
        dept: "Dept. of International Development & Saemaul",
        year: "3rd year",
        activities: [
          { period: "2025 – 2026", desc: "POSCO Beyond, 18th cohort (social problem-solving project in Indonesia)" },
          { period: "2024 – 2025", desc: "Good Neighbors Hanbit, 7th–8th cohorts — puppet troupe for child sexual-abuse prevention (Outstanding Team)" },
          { period: "2025", desc: "Daegu International Development Cooperation Center — planned and joined an education volunteer program in Vietnam" },
          { period: "2025", desc: "Daekku ODA, 4th cohort — ODA awareness content and expert education campaign" },
          { period: "2025", desc: "YU&EYE student monitoring group — education innovation proposal (Encouragement Award)" },
          { period: "2024", desc: "Sangyeok Community Welfare Center — student planning team for the Onmaeul Harmony Festival" },
          { period: "2025", desc: "World Masters Athletics Championships Daegu 2026 — student ambassador (championship & SDGs promotion)" },
          { period: "2025", desc: "Social Leader College Student Mentoring, 16th cohort (mentee)" }
        ],
        education: [
          { period: "Mar 2024 – Present", desc: "Yeungnam University, Dept. of International Development & Saemaul (3rd year)" }
        ]
      },
      yoon: {
        name: "Seoyun Yoon",
        role: "Team Member",
        dept: "Dept. of International Development & Saemaul",
        year: "2nd year",
        activities: [],
        education: [
          { period: "Mar 2025 – Present", desc: "Yeungnam University, Dept. of International Development & Saemaul (2nd year)" }
        ]
      },
      park: {
        name: "Munsik Park",
        role: "Team Member",
        dept: "Dept. of Saemaul & International Development",
        year: "PhD Candidate",
        intro: "Munsik Park is an international development cooperation specialist combining academic expertise with hands-on global field experience. He has successfully led ODA projects such as the Ethiopia Textile Technopark establishment support project and the Uzbekistan IT Park PMC project, strengthening industrial competitiveness in developing countries and advancing the SDGs. In recognition of his outstanding work on the Uzbekistan IT Park PMC project, he received a plaque of appreciation (Outstanding Partner Award) from the President of KOICA in 2025. Drawing on deep insight gained in the field across Myanmar, Laos, Indonesia and beyond, he puts effective, mutually beneficial global cooperation into practice.",
        activities: [
          { period: "Jul 2023 – Present", desc: "Researcher, Global Cooperation Office, Gyeongbuk Technopark (international development cooperation project planning & implementation)", expandable: true },
          { period: "2025", desc: "Plaque of appreciation (Outstanding Partner Award) from the President of KOICA for the Uzbekistan IT Park PMC project" },
          { period: "2019", desc: "Field research on social enterprises in the United Kingdom" },
          { period: "2018", desc: "LG Electronics CSR Field Study (Myanmar)" },
          { period: "2018", desc: "Hyundai Motor Happy Move Global Youth Volunteers, 18th cohort (Laos)" },
          { period: "2017", desc: "International development cooperation internship in Indonesia" },
          { period: "2017", desc: "Exchange with Vietnam National University of Agriculture (VNUA) and overseas Saemaul Undong field visit" },
          { period: "2017", desc: "Gyeongsangbuk-do College Student Saemaul Overseas Volunteer Corps (Kyrgyzstan)" },
          { period: "2016 – 2018", desc: "University exchanges and external activities, incl. Enderun Colleges in the Philippines" }
        ],
        education: [
          { period: "Mar 2026 – Present", desc: "PhD program, Dept. of Saemaul & International Development, Yeungnam University Graduate School" },
          { period: "Mar 2020 – Feb 2026", desc: "Master's degree in Saemaul & International Development, Yeungnam University Graduate School" },
          { period: "Mar 2016 – Feb 2020", desc: "Bachelor's degree in Saemaul & International Development, Yeungnam University" }
        ],
        projects: [
          { agency: "MOTIE (KIAT)", title: "Ethiopia Textile Technopark Establishment Support Project", period: "18.06.01~23.12.31(23.07.01~23.12.31)" },
          { agency: "MOTIE (KIAT)", title: "On-site Technical Guidance for the Textile Sector in Developing Countries (Tajikistan)", period: "21.05.01~23.12.31(23.07.01~23.12.31)" },
          { agency: "MOTIE (KIAT)", title: "On-site Technical Guidance for the Textile Sector in Developing Countries (Cambodia)", period: "21.05.01~23.12.31(23.07.01~23.12.31)" },
          { agency: "MOFA (KOICA)", title: "Foundation Building and Capacity Enhancement for the Sustainable Growth of Uzbekistan IT Park", period: "21.10.01~25.12.31(24.03.01~25.12.31)" },
          { agency: "MOTIE (KIAT)", title: "On-site Technical Guidance for Digital Transformation in El Salvador", period: "23.05.01~27.12.31(23.07.01~27.12.31)" },
          { agency: "MOTIE (KIAT)", title: "Guatemala Textile TASK Center Establishment Support", period: "24.05.01~27.12.31(24.05.01~27.12.31)" },
          { agency: "Gyeongsangbuk-do", title: "2024 Gyeongsangbuk-do Guatemala Machinery Exhibition and Trade Promotion Fair", period: "24.03.01~24.12.31(24.03.01~24.12.31)" }
        ],
        footprint: {
          "Asia": ["South Korea", "Uzbekistan", "Tajikistan", "Cambodia", "Myanmar", "Vietnam", "Indonesia", "Philippines", "Laos", "Kyrgyzstan", "Malaysia", "Singapore", "Japan", "China", "Kazakhstan", "Thailand", "Türkiye", "Hong Kong", "Macau"],
          "Europe": ["United Kingdom", "Netherlands", "Austria", "Russia", "Hungary", "Denmark", "Czechia"],
          "Americas": ["Guatemala", "United States", "Canada"],
          "Oceania": ["Australia", "Fiji"],
          "Africa": ["Ethiopia"]
        }
      }
    },
    privacy: {
      title: "Privacy Policy",
      notice: "This English version is provided for convenience only. In the event of any discrepancy, the Korean version shall prevail and be legally binding.",
      intro: "The Global Saemaul-SDGs Platform (the \"Platform\") is an education and research platform affiliated with the Department of International Development & Saemaul at Yeungnam University. In compliance with the Personal Information Protection Act of the Republic of Korea and other applicable laws, the Platform establishes and publishes this Privacy Policy to protect users' personal information.",
      sections: [
        {
          heading: "1. Personal Information Collected and Purpose of Collection",
          blocks: [
            { type: "list", items: [
              { label: "Sign-up / login:", text: "Email address, password (stored encrypted), nickname — identity verification, account management, and service provision" },
              { label: "Social login (Google, Facebook):", text: "Email address, nickname, profile photo — simplified sign-up and profile linking" },
              { label: "During service use:", text: "Posts and comments, attendance records, point earning/spending history, follow relationships, chatbot conversations — community operation, contribution system operation, and service improvement" },
              { label: "Automatically collected:", text: "Access logs, cookies, device and browser information — service stability and usage statistics" }
            ] },
            { type: "p", text: "The Platform collects only the minimum personal information necessary for its purposes and does not collect sensitive information." }
          ]
        },
        {
          heading: "2. Retention and Use Period",
          blocks: [
            { type: "list", items: [
              { text: "Member information: until account deletion, upon which it is destroyed without delay." },
              { text: "Posts and comments: until the user deletes them or withdraws. Where necessary for other users' normal use of the service, they may remain with the nickname anonymized." },
              { text: "Where retention is required by applicable law, information is kept for the period prescribed by that law." }
            ] }
          ]
        },
        {
          heading: "3. Provision to Third Parties",
          blocks: [
            { type: "p", text: "The Platform does not provide personal information to third parties without the user's consent, except where required by law or upon a lawful request from an investigative agency." }
          ]
        },
        {
          heading: "4. Outsourcing of Personal Information Processing",
          blocks: [
            { type: "p", text: "The Platform may outsource personal information processing to the following providers for service operation, and ensures it is managed safely in accordance with applicable laws." },
            { type: "list", items: [
              { text: "Google (Firebase): member authentication, database, and hosting" },
              { text: "AI service providers: chatbot response generation and post translation (user input may be transmitted to these providers)" }
            ] }
          ]
        },
        {
          heading: "5. User Rights and How to Exercise Them",
          blocks: [
            { type: "p", text: "Users may at any time request access to, correction of, deletion of, or suspension of processing of their personal information, and may request deletion by withdrawing their account. Rights may be exercised through the My Page features on the Platform or the contact below, and the Platform will act without delay. Children under 14 may join only with the consent of a legal guardian." }
          ]
        },
        {
          heading: "6. Use of Cookies",
          blocks: [
            { type: "p", text: "The Platform may use cookies and browser storage (localStorage) to maintain login sessions, save language settings, and compile usage statistics. Users may refuse cookies through their browser settings, though some features may then be limited." }
          ]
        },
        {
          heading: "7. Security Measures",
          blocks: [
            { type: "list", items: [
              { text: "Passwords are stored encrypted in a form that cannot be decrypted." },
              { text: "Data in transit is encrypted with SSL/TLS." },
              { text: "Access to personal information is limited to the minimum personnel necessary for operation." }
            ] }
          ]
        },
        {
          heading: "8. Privacy Officer and Inquiries",
          blocks: [
            { type: "list", items: [
              { text: "Contact: Department of International Development & Saemaul, Yeungnam University (Platform operations team)" },
              { text: "Phone: +82-53-810-2680" },
              { text: "Address: 280 Daehak-ro, Gyeongsan, Gyeongsangbuk-do, Yeungnam University, Republic of Korea" }
            ] },
            { type: "p", text: "For reports or counseling regarding privacy infringement, you may contact the Personal Information Infringement Report Center (privacy.kisa.or.kr, dial 118 within Korea)." }
          ]
        },
        {
          heading: "9. Changes to This Policy",
          blocks: [
            { type: "p", text: "Any changes to this policy will be announced on the Platform with the details and effective date." }
          ]
        }
      ],
      effectiveDate: "Effective date: December 12, 2026"
    },
    terms: {
      title: "Terms of Service",
      notice: "This English version is provided for convenience only. In the event of any discrepancy, the Korean version shall prevail and be legally binding.",
      intro: "These Terms govern the conditions and procedures for using the services of the Global Saemaul-SDGs Platform (the \"Platform\"), an education and research platform affiliated with the Department of International Development & Saemaul at Yeungnam University, and the rights and obligations of the Platform and its users.",
      sections: [
        {
          heading: "1. Services",
          blocks: [
            { type: "p", text: "The Platform provides education and research services related to Saemaul Undong and the SDGs, including a digital archive (e-books and videos), a knowledge hub, a community, an AI chatbot, translation features, and a leadership test. Services may be changed or suspended depending on operational circumstances; significant changes will be announced in advance." }
          ]
        },
        {
          heading: "2. Membership and Account Management",
          blocks: [
            { type: "list", items: [
              { text: "Users may join via email or social login and must provide accurate information." },
              { text: "Users are responsible for managing their accounts and passwords, which may not be transferred or lent to others." },
              { text: "Children under 14 may join only with the consent of a legal guardian." },
              { text: "Users may withdraw at any time; upon withdrawal, personal information is handled in accordance with the Privacy Policy." }
            ] }
          ]
        },
        {
          heading: "3. User Obligations and Prohibited Acts",
          blocks: [
            { type: "list", items: [
              { text: "Misusing another person's personal information or account, or registering false information" },
              { text: "Posting content that insults, defames, or damages the reputation of others" },
              { text: "Posting spam, illegal advertising, or content infringing others' rights such as copyright" },
              { text: "Interfering with the normal operation of the service (abuse of automation tools, unauthorized system access, etc.)" },
              { text: "Acts contrary to applicable laws, public order, or good morals" }
            ] },
            { type: "p", text: "The Platform may delete posts confirmed to involve the above acts or restrict use after prior notice. In urgent cases, action may be taken first with notice given afterward." }
          ]
        },
        {
          heading: "4. Rights to Posts and Their Management",
          blocks: [
            { type: "list", items: [
              { text: "Copyright in posts written by users belongs to the authors." },
              { text: "Users are deemed to permit the Platform to use their posts within the scope of service operation, promotion, and research." },
              { text: "Rights to archive content and design provided by the Platform belong to the Platform or the original rights holders and may not be reproduced or distributed for commercial purposes without authorization." }
            ] }
          ]
        },
        {
          heading: "5. Contribution Points",
          blocks: [
            { type: "list", items: [
              { text: "Contribution points can be earned through Platform activities such as attendance and posting." },
              { text: "Points may be used only within Platform features (badges, titles, etc.) and cannot be refunded or exchanged for cash or goods." },
              { text: "Points obtained by improper means may be reclaimed, and points expire upon termination of the service." }
            ] }
          ]
        },
        {
          heading: "6. AI Features",
          blocks: [
            { type: "p", text: "Chatbot responses and automatic translations are AI-generated and their accuracy and completeness are not guaranteed. For important decisions, please also check the original text and official sources. Input may be transmitted to external AI services to generate responses and translations; please do not enter sensitive personal information." }
          ]
        },
        {
          heading: "7. Limitation of Liability",
          blocks: [
            { type: "p", text: "The Platform is a non-profit service for education and research and is not liable for damages arising from force majeure, such as natural disasters, or from causes attributable to users. Damages caused by the Platform's intent or gross negligence are governed by applicable laws." }
          ]
        },
        {
          heading: "8. Changes to the Terms and Governing Law",
          blocks: [
            { type: "p", text: "Any changes to these Terms will be announced on the Platform with the details and effective date. These Terms are interpreted under the laws of the Republic of Korea, and disputes are handled in accordance with the procedures prescribed by applicable laws." }
          ]
        }
      ],
      effectiveDate: "Effective date: December 12, 2026"
    },
    auth: {
      loginTitle: "Log In",
      signupTitle: "Resident Registration (Sign Up)",
      nicknameTitle: "Set Anonymous Nickname",
      loginSubtitle: "Sign in with your Saemaul resident account.",
      signupSubtitle: "Become a resident and build your village contribution.",
      nicknameSubtitle: "Set the nickname shown in the resident registry.",
      loginTab: "Log In",
      signupTab: "Register",
      emailLabel: "Email Address",
      passwordLabel: "Password",
      passwordMinLabel: "Password (6+ characters)",
      confirmPasswordLabel: "Confirm Password",
      nicknameLabel: "Resident Nickname",
      nicknamePlaceholder: "Shown in registry (2–10 chars)",
      nicknameInputPlaceholder: "Enter nickname (2–10 chars)",
      nicknameWarning: "⚠️ If you don't want your real name shown, be sure to set a unique nickname.",
      loginSubmit: "Log In",
      signupSubmit: "Apply for Registration",
      nicknameSubmit: "Save & Register",
      googleNotice: "Your Google account is linked! If you don't want your real name shown, set a **resident nickname** for the registry below.",
      socialLogin: "Quick Sign-In",
      googleStart: "Continue with Google",
      loginSuccessUnverified: "You're logged in! (Note: your email is not verified yet. Click the link in the verification email we sent — not a code. If it hasn't arrived, please check your spam folder.)",
      loginSuccess: "Login successful!",
      googleLoginSuccess: "Successfully logged in!",
      signupSuccess: "Sign-up successful! A verification email has been sent to your address. Click the link in the email to complete verification. If you don't see it, please check your spam folder.",
      nicknameSuccess: "Nickname set — registration complete! 🌱",
      errInvalidCredential: "Email or password does not match.",
      errInvalidEmail: "Invalid email format.",
      errLoginFailed: "Login failed.",
      errPasswordMismatch: "Passwords do not match.",
      errNicknameLength: "Nickname must be 2–10 characters.",
      errEmailInUse: "This email address is already in use.",
      errWeakPassword: "Password must be at least 6 characters.",
      errSignupFailed: "Sign-up failed.",
      errGoogleLoginFailed: "Google login failed.",
      errNicknameFailed: "An error occurred while setting your nickname."
    },
    residents: {
      title: "Saemaul Resident Registry",
      subtitle: "See the contribution rankings and find your fellow residents.",
      searchPlaceholderWithEmail: "Search residents by name or email...",
      searchPlaceholder: "Search residents by name...",
      sortRanking: "Contribution Ranking",
      sortFollowers: "Popular Residents",
      sortNewest: "Newest Members",
      loading: "Loading the resident registry...",
      empty: "No residents match your search.",
      anonymous: "Anonymous Resident",
      private: "Private",
      followers: "{{count}} followers"
    },
    userProfile: {
      header: "Resident Profile",
      loading: "Opening the resident registry...",
      notFound: "This resident is not registered or has no profile.",
      save: "Save",
      cancel: "Cancel",
      editNicknameTitle: "Change nickname (ticket required)",
      admin: "Admin",
      adminViewMode: "Admin view mode",
      privateTitle: "Private Profile",
      privateDesc: "This member has set their profile to private. Access is restricted to protect their information.",
      following: "Following",
      follow: "Follow",
      followAction: "Follow",
      back: "← Back",
      followersList: "Followers",
      followingList: "Following",
      totalCount: "{{count}} total",
      listLoading: "Loading list...",
      listEmpty: "No fellow residents registered.",
      posts: "Posts",
      followers: "Followers",
      followingLabel: "Following",
      followersTitle: "View followers",
      followingTitle: "View following",
      pointsHeld: "Contribution Points",
      pointsTotal: "Lifetime Points Earned",
      attendance: "Total Attendance",
      attendanceUnit: "{{count}} times",
      approvedFixes: "Approved Record Corrections",
      approvedFixesUnit: "{{count}}",
      titlesOwned: "Titles Earned",
      visibilitySetting: "Show Profile to Others",
      adminAdjustTitle: "Admin Point Adjustment",
      givePoints: "Give Points",
      takePoints: "Take Points",
      pointsPlaceholder: "Points (P)",
      reasonPlaceholder: "Reason (optional)",
      giveSubmit: "Give +{{amount}} P",
      takeSubmit: "Take -{{amount}} P",
      alertTicketNeeded: "To change your nickname, first buy a Nickname Change Ticket (50 P) at the Gupanjang general store. 🏪",
      alertEnterNickname: "Please enter a nickname.",
      alertNicknameLength: "Nickname must be 2–10 characters.",
      alertNicknameChanged: "Nickname changed successfully! 🎫",
      alertNicknameFailed: "Failed to change nickname.",
      alertFollowRequired: "Follow this resident (or be followed by them) to view their follower/following lists. 🤝",
      alertListFailed: "An error occurred while loading the list.",
      alertLoginRequired: "Login required.",
      alertFollowFailed: "An error occurred while processing the follow.",
      alertVisibilityFailed: "Failed to change profile visibility.",
      alertInvalidPoints: "Please enter a valid number of points (positive).",
      defaultGiveReason: "Points granted by admin",
      defaultTakeReason: "Points reclaimed by admin",
      alertAdjustDone: "✅ {{amount}} P applied to {{name}}!",
      alertError: "Error: {{message}}"
    },
    gupanjang: {
      title: "Saemaul Gupanjang",
      subtitle: "Spend your hard-earned contribution points on titles and badges.",
      myPoints: "My contribution points:",
      shopTab: "Buy Badges",
      titleTab: "Equip Titles",
      owned: "Owned",
      locked: "Locked",
      free: "Free",
      prerequisite: "Requires the {{name}} badge first",
      prerequisiteShort: "{{name}} required",
      claimNow: "Claim Now",
      buy: "Buy",
      generalStore: "Gupanjang General Store (Consumables)",
      nicknameTicket: "Resident Nickname Change Ticket",
      ticketOwned: "Owned: {{count}}",
      ticketDesc: "Change the nickname shown in the resident registry and community once.",
      currentTitle: "Currently equipped title:",
      leaderTitle: "Leader Title",
      equipped: "Equipped",
      equip: "Equip",
      badgeTitleDesc: "Official leader title granted to {{name}} holders",
      badgeTitleHint: "Unlock by buying [{{name}}] at the Gupanjang store",
      alertLoginRequired: "Login is required for this service.",
      alertNotEnoughPoints: "Not enough points. Earn more through attendance check-ins and posting!",
      alertBadgeBought: "🎉 [{{name}}] purchased! Equip your leader title in the Titles tab.",
      alertBuyFailed: "An error occurred during purchase.",
      alertEquipFailed: "An error occurred while equipping the title.",
      alertTicketBought: "🎫 Nickname Change Ticket purchased!"
    },
    badges: {
      basic: { name: "Basic Saemaul Badge", short: "Basic", title: "[Basic] Saemaul Leader", description: "Entry-level leader badge given by default" },
      selfHelp: { name: "Self-help Saemaul Badge", short: "Self-help", title: "[Self-help] Saemaul Leader", description: "Leader badge for the stage of practicing self-help" },
      selfReliance: { name: "Self-reliance Saemaul Badge", short: "Self-reliance", title: "[Self-reliance] Saemaul Leader", description: "Leader badge for the stage of standing on one's own" },
      selfManagement: { name: "Self-management Saemaul Badge", short: "Self-management", title: "[Self-management] Saemaul Leader", description: "Leader badge for the stage of leading village management" },
      welfare: { name: "Welfare Saemaul Badge", short: "Welfare", title: "[Welfare] Saemaul Leader", description: "An honorable badge for building a welfare society where everyone thrives" }
    },
    titles: {
      sprout: { name: "Saemaul Sprout", description: "A resident who has taken their first step into the Saemaul Undong archive", hint: "Granted automatically on sign-up" },
      dawnRiser: { name: "Dawn Riser", description: "Diligently opens the morning and keeps up attendance", hint: "Reach 7 total attendance check-ins" },
      dawnStars: { name: "Million Dawn Stars", description: "A symbol of diligence lighting up the village darkness", hint: "Reach 30 total attendance check-ins" },
      spokesperson: { name: "Village Spokesperson", description: "Took the first step in communicating with neighbors", hint: "Write your first post or comment" },
      warmNeighbor: { name: "Warm Neighbor", description: "Receives warm responses from fellow residents", hint: "Earn 10 total likes on your posts/comments" },
      pride: { name: "Pride of the Village", description: "The most popular leader at the heart of the Saemaul community", hint: "Earn 30 total likes on your posts/comments" },
      recordRestorer: { name: "Record Restorer", description: "First restored a lost Saemaul record", hint: "Get 1 record correction finally approved" },
      historyEditor: { name: "History Editor", description: "An editor who steadily corrects the records", hint: "Get 5 record corrections finally approved" },
      eyeOfSaemaul: { name: "Eye of Saemaul", description: "A guardian of knowledge who greatly contributed to setting history right", hint: "Get 15 record corrections finally approved" }
    },
    mockNames: {
      mock_laos_leader: "Overseas Youth Leader",
      mock_gumi_leader: "Gumi Youth Leader",
      mock_hope_member: "Hope Village Women's Member"
    }
  }
};
