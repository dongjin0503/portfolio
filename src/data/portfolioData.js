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
    '정보통신전자공학 전공과 차량통신 복수전공을 통해 네트워크와 시스템의 기반을 다졌고, Java 풀스택 과정을 수료하며 실시간 통신(WebSocket, LiveKit)과 클라우드 배포까지 직접 부딪히며 서비스를 완성해 왔습니다. 코드를 잘 짜는 것을 넘어, 팀원이 읽기 편하고 함께 유지보수하기 좋은 구조를 고민합니다.',
  aboutFacts: [
    { label: 'NAME', value: '서현수 · Seo Hyunsu (2001)' },
    { label: 'MAJOR', value: '대전대학교 정보통신전자공학 전공' },
    { label: 'DOUBLE MAJOR', value: 'DSC 공유대학 차량통신 복수전공' },
    { label: 'CERTIFICATE', value: 'SQLD · 정보처리기사 (필기)' },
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
      'MyBatis',
      'JWT',
      'Maven',
      'Oracle',
      'WebSocket (STOMP)',
      'LiveKit (SFU)',
      'Python AI Server',
      'Nginx',
      'GCP (Compute Engine · Cloud Storage)',
      'Firebase Hosting',
      'GitHub Actions',
    ],
    // [수정] 담당 역할 내용을 상세하게 보완할 수 있습니다
    roles: [
      {
        title: 'Git 관리자',
        detail: '협업 컨벤션 문서 작성, 브랜치 전략 관리, PR 리뷰 및 머지 총괄',
      },
      {
        title: '이상형 매칭 알고리즘 개발',
        detail: '사용자가 입력한 이상형 조건을 기반으로 추천 프로필 리스트를 구성하는 매칭 로직 구현',
      },
      {
        title: '라이브 방송 기능 개발',
        detail: 'LiveKit(SFU) 연동 기반 실시간 영상 스트리밍 구현',
      },
      {
        title: '대시보드 구현',
        detail: '서비스 주요 지표 및 관리 대시보드 개발',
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
        heading: 'Case 03. 라이브 방송 시청자 수 불일치',
        problem:
          '시청자가 퇴장 버튼 없이 브라우저 탭을 닫거나 네트워크가 끊기면, 실제로는 나간 시청자가 목록과 시청자 수에 그대로 남아 있었습니다. 이 때문에 최대 인원(50명) 제한에도 걸려 새 시청자가 입장하지 못하는 문제가 생겼습니다.',
        cause:
          '퇴장 처리가 프론트엔드의 "나가기" 요청에만 의존하고 있어, 브라우저가 비정상 종료되면 서버가 퇴장을 알 수 없어 LIVE_VIEWER 데이터가 정리되지 않았습니다.',
        solution:
          'LiveKit 서버가 보내는 participant_left Webhook을 받아 해당 시청자의 LIVE_VIEWER 데이터를 삭제하고 시청자 수를 다시 계산하도록 바꿔, 퇴장 판단을 클라이언트가 아닌 미디어 서버 기준으로 일원화했습니다.',
      },
    ],
  },
  {
    id: 'zzannae',
    index: '02',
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
        title: '북마크 & 참여 기록',
        detail: '관심 업소 저장 및 모임 참여 이력 조회 기능 구현',
      },
      {
        title: '모임 실시간 채팅',
        detail: 'WebSocket(STOMP) 기반 실시간 채팅방 구축 및 메시지 송수신 처리',
      },
      {
        title: '자유게시판',
        detail: '게시글 CRUD, 검색 및 페이징 기능 구현',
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
        heading: 'Case 01. 코드 병합 후 한글 인코딩 깨짐 현상',
        problem:
          'Git 병합 이후 여러 JSP 및 Java 파일의 한글 문자열이 전부 깨져 화면과 주석이 정상 표시되지 않았습니다.',
        cause:
          '팀원마다 IDE 기본 파일 인코딩 설정(MS949 / EUC-KR / UTF-8)이 달라 병합 과정에서 문자가 손상되었습니다.',
        solution:
          '손상된 파일 10개를 커밋 이력 기반으로 복구하고, IDE·Tomcat·프로젝트 전체 인코딩 설정을 UTF-8로 통일해 재발을 막았습니다.',
      },
      {
        heading: 'Case 02. 실시간 채팅 XSS 취약점 대응',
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
    period: '2026.06 ~ 2026.12',
    category: 'BOOTCAMP',
    title: 'Java 풀스택 & 생성형 AI 서비스 개발 과정',
    org: '한국정보교육원',
  },
  {
    period: '2025.02 ~ 2025.12',
    category: 'LEADERSHIP',
    title: '학생회장',
    org: '정보통신전자공학과 학생회',
  },
  {
    period: '2024.03 ~ 2026.02',
    category: 'DOUBLE MAJOR',
    title: 'DSC 공유대학 차량통신 복수전공',
    org: '대전·세종·충남 지역혁신플랫폼 공유대학',
  },
  {
    period: '2020.03 ~ 2026.02',
    category: 'UNIVERSITY',
    title: '정보통신전자공학 전공',
    org: '대전대학교',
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
