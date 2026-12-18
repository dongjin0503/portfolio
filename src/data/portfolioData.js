/* ==========================================================================
   Hyunsu. Portfolio — 중앙 데이터 파일
   [수정] 본인 정보·링크·프로젝트·이력·비전 문구를 여기서 한 번에 수정할 수 있습니다.
   ========================================================================== */

export const PROFILE = {
  brand: 'SEO HYUNSU',
  nameKo: '서현수',
  nameEn: 'Seo Hyunsu',
  birthYear: '2001',
  roleLines: ['Backend / Fullstack', 'Developer'],
  // [수정] 본인 GitHub 주소와 전화번호로 교체하세요
  githubUrl: 'https://github.com/dongjin0503',
  phone: '010-8679-0924',
  email: 'dongjin7251@naver.com',
  // [수정] 본인만의 한 줄 소개 문구로 수정하세요
  heroTaglinePrefix: '함께 일하기 편한 개발자, ',
  heroTaglineName: '서현수',
  heroTaglineSuffix: '입니다.',
  aboutCaption: '소통하고, 검토하고, 연결합니다.',
  // [수정] 자기소개 문단을 자유롭게 수정하세요
  aboutLead: [
    '명확한 협업 기준과 구조적인 문제 해결로',
    '팀의 속도와 완성도를 높이는 신입 개발자입니다.',
  ],
  aboutBody:
    '정보통신 • 전자공학과 전공과 차세대통신융합 복수전공을 통해 네트워크와 시스템의 기반을 다졌고, Java 풀스택 과정을 수료하며 실시간 통신(WebSocket, LiveKit)과 클라우드 배포까지 직접 부딪히며 서비스를 완성해 왔습니다. 코드를 잘 짜는 것을 넘어, 팀원이 읽기 편하고 함께 유지보수하기 좋은 구조를 고민합니다.',
  aboutFacts: [
    { label: 'NAME', value: '서현수 · Seo Hyunsu (2001)' },
    { label: 'MAJOR', value: '대전대학교 정보통신 • 전자공학과' },
    { label: 'DOUBLE MAJOR', value: 'DSC 공유대학 차세대통신융합전공' },
    { label: 'CERTIFICATE', value: '정보처리기사 · SQLD' },
    {
      label: 'EDUCATION',
      value: 'Java 풀스택 & 생성형 AI 서비스 개발 과정 수료 (한국정보교육원)',
    },
  ],
  contactSubtitle: [

    '편하게 연락해 주시면 빠르게 회신드리겠습니다.',
  ],
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'history', label: 'History' },
  { id: 'vision', label: 'Vision' },
  { id: 'contact', label: 'Contact' },
];

// [수정] 히어로 손글씨 타이핑 키워드
export const TYPING_WORDS = ['DEVELOPER', 'COLLABORATOR', 'PROBLEM SOLVER'];

// [수정] 이미지 경로 (public/images/ 안의 파일 교체 시 같은 이름으로 덮어쓰면 됩니다)
export const IMAGES = {
  heroMain: '/images/hero-main.jpg',
  heroVideo: '/images/hero-main.mp4',
  heroVideoPoster: '/images/hero-main-poster.jpg',
  heroSub: '/images/hero-sub.jpg',
  heroSub2: '/images/hero-sub2.png',
  aboutProfile: '/images/about-profile.jpg',
  projectSilhouetteMatching: '/images/project-silhouette-matching.webp',
  projectSilhouetteLive: '/images/project-silhouette-live.webp',
  projectZzannae: '/images/project-zzannae.jpg',
  projectV2Db: '/images/project-v2-db.png',
  projectV2Load: '/images/project-v2-load.png',
};

export const SKILL_GROUPS = [
  {
    category: 'Backend',
    items: [
      { name: 'Java', icon: 'java' },
      { name: 'Spring Boot', icon: 'spring' },
      { name: 'Spring MVC', icon: 'spring' },
      { name: 'Spring JDBC', icon: 'database' },
      { name: 'MyBatis', icon: 'database' },
      { name: 'JWT', icon: 'code' },
      { name: 'JSP / JSTL', icon: 'code' },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'HTML5', icon: 'html' },
      { name: 'CSS3', icon: 'css' },
      { name: 'JavaScript', icon: 'js' },
      { name: 'jQuery', icon: 'js' },
      { name: 'React', icon: 'react' },
      { name: 'Vite', icon: 'vite' },
      { name: 'Zustand', icon: 'react' },
      { name: 'Axios', icon: 'code' },
    ],
  },
  {
    category: 'Database',
    items: [{ name: 'Oracle', icon: 'database' }],
  },
  {
    category: 'Realtime',
    items: [
      { name: 'WebSocket (STOMP)', icon: 'realtime' },
      { name: 'LiveKit', icon: 'video' },
    ],
  },
  {
    category: 'Infra / Deploy',
    items: [
      { name: 'GCP Compute Engine', icon: 'cloud' },
      { name: 'GCP Cloud Storage', icon: 'cloud' },
      { name: 'Firebase Hosting', icon: 'flame' },
      { name: 'AWS EC2', icon: 'cloud' },
      { name: 'Nginx', icon: 'server' },
      { name: 'Tomcat', icon: 'server' },
    ],
  },
  {
    category: 'Tools',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'GitHub Actions', icon: 'github' },
      { name: 'Maven', icon: 'package' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'silhouette',
    index: '01',
    title: 'Silhouette',
    subtitleKo: '실루엣',
    // [수정] 기간 및 팀 인원 수정
    period: '2026.11 ~ 2026.12 · 4인 팀 프로젝트',
    summary:
      '블라인드·이상형 매칭, 실시간 채팅, 그리고 LiveKit 기반 라이브 방송을 결합한 소개팅 웹 서비스',
    images: [
      {
        src: IMAGES.projectSilhouetteMatching,
        alt: 'Silhouette AI 이상형 매칭 대기열 화면',
        caption: 'AI 이상형 매칭',
      },
      {
        src: IMAGES.projectSilhouetteLive,
        alt: 'Silhouette 라이브 방송 및 실시간 채팅 화면',
        caption: '라이브 방송 · 실시간 채팅',
      },
    ],
    techStack: [
      'React',
      'Vite',
      'Zustand',
      'Axios',
      'Spring Boot (Java 21)',
      'Spring Security (JWT)',
      'Spring AI',
      'MyBatis',
      'Maven',
      'Oracle',
      'WebSocket (STOMP)',
      'LiveKit (SFU)',
      'Python AI Server',
      'SightEngine',
      'Solapi',
      'Kakao Maps API',
      'Nginx',
      'GCP (Compute Engine · Cloud Storage)',
      'Firebase Hosting',
      'GitHub Actions',
    ],
    // [수정] 담당 역할 내용을 상세하게 보완할 수 있습니다
    roles: [
      {
        title: 'Git 관리자',
        detail: '협업 컨벤션(커밋·브랜치·PR 규칙) 문서화, Fork 기반 PR 리뷰 및 머지 총괄',
      },
      {
        title: '라이브 방송 기능 개발',
        detail: 'LiveKit(SFU) 기반 1:N 라이브 방송 구현 — 방송 목록, 실시간 채팅, 강퇴·차단, 1080p 송출',
      },
      {
        title: '이상형 매칭 · 블라인드 채팅',
        detail: '이상형 조건 기반 양방향 점수 매칭, 블라인드 채팅(타이머, GO/STOP 투표, AI 추천답변) 구현',
      },
      {
        title: '관리자 대시보드 · 내 주변 추천',
        detail: '관리자 주간 통계 대시보드(Recharts), 주소지 기반 내 주변 추천 구현',
      },
      {
        title: '배포 구성',
        detail: 'Firebase Hosting 프론트엔드 배포 설정, GitHub Actions 배포 워크플로우 구성',
      },
    ],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/dongjin0503/Silhouette',
        primary: false,
      },
      {
        label: 'Live Service',
        href: 'https://silhouette.love',
        primary: true,
      },
    ],
    hasArchitecture: true,
    troubleshooting: [
      {
        heading: 'Case 01. 계층 간 필드명 표기 불일치로 인한 데이터 매핑 오류',
        problem:
          '프론트엔드·백엔드·DB 사이 필드명 표기가 제각각(camelCase와 snake_case 혼용)이어서 API 응답을 받을 때 값이 비어 있거나 매핑되지 않는 오류가 자주 발생했습니다.',
        cause:
          '프로젝트 초기에 팀 내 통합 네이밍 컨벤션이 정립되지 않아 파트별로 다른 표기 기준을 사용했습니다.',
        solution:
          'Java·JSON 필드는 camelCase, DB 컬럼은 snake_case로 계층별 규칙을 정해 협업 컨벤션 문서에 명시하고, 두 표기 사이 변환을 MyBatis 매핑 계층에서 일괄 처리하도록 통일해 오류를 없앴습니다.',
      },
      {
        heading: 'Case 02. 배포 후 WebSocket(WSS) 연결 실패',
        problem:
          '로컬에서는 정상 동작하던 실시간 채팅·라이브 기능이 GCP 배포 후 WebSocket 핸드셰이크 단계에서 연결에 실패했습니다.',
        cause:
          'Nginx 리버스 프록시가 기본적으로 HTTP/1.0으로 요청을 넘기고 Upgrade·Connection 헤더를 전달하지 않아 WebSocket 프로토콜 전환이 이루어지지 않았습니다.',
        solution:
          'Nginx location 설정에 proxy_http_version 1.1과 Upgrade·Connection 헤더 전달을 추가하고, 연결 유지를 위해 proxy_read_timeout을 늘려 WSS 연결을 안정화했습니다.',
      },
      {
        heading: 'Case 03. 방송자 새로고침 시 라이브 방송이 즉시 종료되는 문제',
        problem:
          '방송자가 새로고침하거나 창을 닫는 순간 방송이 바로 종료되어, 잠깐의 실수나 네트워크 끊김에도 시청자 전원이 방송에서 나가게 되는 문제가 있었습니다.',
        cause:
          '페이지를 떠날 때 프론트엔드가 종료 API를 바로 호출하고 있어, 의도한 종료와 일시적인 연결 끊김을 구분하지 못했습니다.',
        solution:
          '연결이 끊겨도 종료 API를 호출하지 않도록 바꾸고, LiveKit 웹훅으로 방송자 연결 끊김을 기록한 뒤 스케줄러가 60초 넘게 돌아오지 않은 방송만 종료하도록 변경했습니다. 즉시 종료는 "방송 종료" 버튼으로만 하도록 해, 1분 안에 재접속하면 방송이 그대로 이어집니다.',
      },
    ],
  },
  {
    id: 'silhouette-v2',
    index: '02',
    title: 'Silhouette v2',
    subtitleKo: '이상형 매칭 고도화',
    period: '2026.12.03 ~ 2026.12.11 · 개인 프로젝트 (리팩토링 · 고도화)',
    summary:
      '대기자마다 3초 주기로 실행되던 이상형 매칭 후보 조회를 5초 주기 일괄 매칭 구조로 전환해, 대기자 1,000명 기준 DB 부하를 99.9% 줄인 성능 고도화 프로젝트',
    images: [
      {
        src: IMAGES.projectV2Db,
        alt: '대기자 수에 따른 DB 사용률 개선 전후 비교 그래프',
        caption: '대기자 수별 DB 사용률 (개선 전 · 후)',
        fit: 'contain',
      },
      {
        src: IMAGES.projectV2Load,
        alt: '실제 부하 시험에서 DB CPU와 응답 시간을 비교한 그래프',
        caption: '실제 부하 시험 — DB CPU · 응답 시간',
        fit: 'contain',
      },
    ],
    techStack: [
      'Java 21',
      'Spring Boot (@Scheduled)',
      'MyBatis',
      'WebSocket (STOMP)',
      'Oracle (Index Tuning)',
      'JUnit 5',
    ],
    roles: [
      {
        title: '일괄 매칭 구조 전환',
        detail:
          '대기자별 3초 폴링 후보 조회를 스케줄러 기반 5초 주기 일괄 매칭으로 변경 (DB 조회 2회 + 서버 메모리 점수 계산)',
      },
      {
        title: '코드 리팩토링',
        detail:
          'SQL에 있던 점수 계산·짝짓기를 IdealScoreCalculator·IdealPairMatcher로 분리, 단위 테스트 14개 → 29개 확대',
      },
      {
        title: '실시간 알림 · DB 개선',
        detail:
          '3초 폴링을 WebSocket 실시간 매칭 알림으로 변경, IDEAL_TYPE(LOGIN_ID) 인덱스 추가, 대기 시간을 서버 메모리 대신 DB 시각 기준으로 계산',
      },
      {
        title: '성과',
        detail:
          '대기자 1,000명 기준 DB 사용률 430% → 0.32%, 실제 부하 시험 응답 p95 9.6초 → 2.7ms, 대기자 1만 명에서도 DB 사용률 2.4%',
      },
    ],
    links: [
      {
        label: 'Report',
        href: 'https://github.com/dongjin0503/Silhouette/tree/version2/hyeonsu-ideal-batch-matching/docs/version2/ideal-batch-matching',
        primary: true,
      },
    ],
    hasArchitecture: false,
    troubleshooting: [
      {
        heading: 'Case 01. 동시 매칭 시 교착(ORA-00060)과 선점 충돌',
        problem:
          '여러 대기자가 동시에 서로를 매칭하면서 교착(ORA-00060)과 "다른 사람이 먼저 데려감" 상황이 발생해, 최대 3회 재시도 로직이 서비스 코드를 복잡하게 만들었습니다.',
        cause:
          '대기자마다 각자 최고점 상대를 찾아 선점하는 구조라, 같은 상대를 두고 여러 트랜잭션이 동시에 경쟁했습니다.',
        solution:
          '스케줄러가 대기자 전체의 점수를 한 번에 계산하고 점수가 높은 쌍부터 한 곳에서 순서대로 확정하도록 바꿔, 경쟁 자체를 없애고 재시도·교착 처리 로직을 제거했습니다.',
      },
    ],
  },
  {
    id: 'zzannae',
    index: '03',
    title: '짠내맵',
    subtitleKo: 'Zzannae Map',
    // [수정] 실제 프로젝트 기간으로 교체하세요
    period: '2026.09 ~ 2026.10 · 3인 팀 프로젝트',
    summary:
      '행정안전부 공공데이터와 카카오맵 API를 결합한 착한가격업소 탐색·모임 지도 서비스',
    image: IMAGES.projectZzannae,
    imageAlt: '짠내맵 카카오맵 기반 착한가격업소 지도 서비스 대표 화면',
    techStack: [
      'Java 11',
      'Spring MVC',
      'Spring JDBC',
      'JSP',
      'jQuery',
      'AJAX',
      'Oracle',
      'Tomcat 9',
      'WebSocket (STOMP)',
      'Kakao Map API',
    ],
    roles: [
      {
        title: '모임 실시간 채팅',
        detail: 'Spring WebSocket과 STOMP.js 기반 모임별 실시간 채팅 통신 구현',
      },
      {
        title: '자유게시판',
        detail:
          '카테고리(자유·정보·질문)별 게시글 작성 및 검색 기능 구현, 첨부파일 업로드 처리, 댓글·대댓글 및 게시물 추천 기능 구현',
      },
      {
        title: '마이페이지 활동 기록',
        detail:
          '작성한 게시글, 참여한 챌린지, 북마크한 파티글·챌린지 등 마이페이지 활동 기록 조회 기능 구현',
      },
    ],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/dongjin0503/mapproject',
        primary: false,
      },
    ],
    hasArchitecture: false,
    troubleshooting: [
      {
        heading: 'Case 01. 팀원별 개별 DB로 인한 통합 시 스키마 불일치',
        problem:
          '팀원마다 각자의 DB로 개발하다가 통합하는 과정에서 테이블과 컬럼 구조가 서로 맞지 않아 기능이 정상 동작하지 않았습니다.',
        cause:
          '개발 중 DB 변경 이력을 기록하거나 공유하지 않아, 누가 어떤 테이블·컬럼을 바꿨는지 추적할 수 없었습니다.',
        solution:
          '팀원별 변경 내역을 대조·정리해 하나의 스키마로 통합하고, 이후에는 DB를 변경할 때마다 변경 이력을 즉시 기록·공유하는 방식으로 개선했습니다.',
      },
      {
        heading: 'Case 02. 코드 병합 후 한글 인코딩 깨짐 현상',
        problem:
          'Git 병합 이후 여러 JSP 및 Java 파일의 한글 문자열이 전부 깨져 화면과 주석이 정상 표시되지 않았습니다.',
        cause:
          '팀원마다 IDE 기본 파일 인코딩 설정(MS949 / EUC-KR / UTF-8)이 달라 병합 과정에서 문자가 손상되었습니다.',
        solution:
          '손상된 파일 10개를 커밋 이력 기반으로 복구하고, IDE·Tomcat·프로젝트 전체 인코딩 설정을 UTF-8로 통일해 재발을 막았습니다.',
      },
      {
        heading: 'Case 03. 실시간 채팅 XSS 취약점 대응',
        problem:
          '실시간 채팅 입력창에 HTML 태그나 스크립트를 입력하면 그대로 DOM에 렌더링되어 실행되는 XSS 취약점을 발견했습니다.',
        cause:
          '수신한 채팅 메시지를 화면에 출력할 때 특수문자 이스케이프 처리가 누락되어 HTML로 해석되었습니다.',
        solution:
          '수신한 메시지를 jQuery의 text()로 텍스트 노드에 넣은 뒤 html()로 꺼내 HTML 특수문자(&, <, >)를 엔티티로 변환하는 esc() 함수를 만들고, 일반 메시지·입장·퇴장·작성자 표시 등 모든 채팅 출력 경로에 적용했습니다.',
      },
    ],
  },
];

// [수정] History (로드맵) 데이터 — 항목을 추가/수정하면 자동으로 화면에 반영됩니다.
export const HISTORY_ITEMS = [
  {
    period: '2026.12',
    category: 'CERTIFICATE',
    title: '정보처리기사',
    org: '한국산업인력공단',
  },
  {
    period: '2026.12',
    category: 'AWARD',
    title: '기업 프로젝트 장려상 (Silhouette)',
    org: '한국정보교육원',
  },
  {
    period: '2026.12',
    category: 'CERTIFICATE',
    title: 'SQLD (SQL 개발자)',
    org: '한국데이터산업진흥원',
  },
  {
    period: '2026.06 ~ 2026.12',
    category: 'BOOTCAMP',
    title: 'Java 풀스택 & 생성형 AI 서비스 개발 과정',
    org: '한국정보교육원',
  },
  {
    period: '2025.11',
    category: 'AWARD',
    title: '학과 캡스톤디자인 경진대회 우수상',
    org: '대전대학교',
  },
  {
    period: '2025.11',
    category: 'AWARD',
    title: '초중고대 연합 창업경진대회 우수상',
    org: '대전대학교',
  },
  {
    period: '2025.09',
    category: 'CERTIFICATE',
    title: '정보처리기사 (필기)',
    org: '한국산업인력공단',
  },
  {
    period: '2025.07',
    category: 'PROGRAM',
    title: 'CO-WEEK ACADEMY',
    org: '사물인터넷 혁신융합대학사업단',
  },
  {
    period: '2025.06',
    category: 'SCHOLARSHIP',
    title: '성적우수장학',
    org: '대전대학교',
  },
  {
    period: '2025.02 ~ 2026.01',
    category: 'LEADERSHIP',
    title: '학생회장',
    org: '정보통신 • 전자공학과 학생회',
  },
  {
    period: '2024.03 ~ 2026.02',
    category: 'DOUBLE MAJOR',
    title: 'DSC 공유대학 차세대통신융합전공',
    org: '대전·세종·충남 지역혁신플랫폼 공유대학',
  },
  {
    period: '2020.03 ~ 2026.02',
    category: 'UNIVERSITY',
    title: '정보통신 • 전자공학과',
    org: '대전대학교',
  },
];

// [추가] History 하단 - 전공 외 이력사항 (아르바이트 · 사회경험)
export const EXTRA_EXPERIENCE = [
  {
    period: '2024.07 ~ 2025.01',
    title: '대전 지역 단기 행사',
    detail: '한우숯불구이축제, 중앙시장 야시장 등',
    role: '행사 현장 운영 보조',
  },
  {
    period: '2023.12 ~ 2024.02',
    title: '샤니 (SHANY)',
    role: '제빵용 충전물(잼·소스류) 제조 및 배합 보조',
  },
  {
    period: '2023.06 ~ 2023.08',
    title: '샤니 (SHANY)',
    role: '상하차, 컨베이어 레일 분류 및 적재',
  },
  {
    period: '2022.11 ~ 2023.01',
    title: '빨봉분식 노량진점',
    role: '조리 및 홀 서빙',
  },
];

// [수정] Vision 키워드 카드 3개
export const VISION_CARDS = [
  {
    num: '01',
    tagEn: 'Collaboration',
    keyword: '협업',
    lines: [
      'Git 관리자로 컨벤션을 만들고 팀의 흐름을 정리하는 개발자.',
      '명확한 규칙과 리뷰 문화로 모두가 편하게 코드를 합칠 수 있는 환경을 만듭니다.',
    ],
    className: 'vision-card-1',
  },
  {
    num: '02',
    tagEn: 'Ownership',
    keyword: '책임감',
    lines: [
      '학생회장 경험을 바탕으로, 맡은 기능을 배포까지 책임지고 완수하는 사람.',
      '설계부터 실제 운영 환경 배포까지 끝까지 마무리하며 팀의 신뢰를 쌓습니다.',
    ],
    className: 'vision-card-2',
  },
  {
    num: '03',
    tagEn: 'Problem Solving',
    keyword: '문제 해결',
    lines: [
      '인코딩·XSS·네이밍 문제를 원인부터 찾아 구조적으로 해결.',
      '당장의 오류만 덮지 않고, 같은 문제가 반복되지 않는 단단한 기준을 세웁니다.',
    ],
    className: 'vision-card-3',
  },
];
