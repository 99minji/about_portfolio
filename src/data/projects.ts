import type { Project } from "@/types/portfolio";

const iqooccaExternalLinks = [
  {
    label: "아이쿠카 공식 웹사이트",
    href: "https://www.iqoocca.ai/"
  },
  {
    label: "App Store에서 아이쿠카 보기",
    href: "https://apps.apple.com/kr/app/%EC%95%84%EC%9D%B4%EC%BF%A0%EC%B9%B4/id1500709264"
  }
];

export const projects: Project[] = [
  {
    number: "01",
    slug: "iqoocca-community",
    company: "아이쿠카",
    category: "company",
    title: "커뮤니티",
    description: "운영 앱의 학부모 커뮤니티를 동료와 함께 개발한 프로젝트",
    detailDescription: "게시글 화면과 API 연동, 동네 인증 복귀·신고·제재 가드 구현을 맡은 커뮤니티 공동 개발",
    role: "Frontend Developer · 공동 개발",
    period: "2025.08 — 2026.08",
    tech: [
      "React Native",
      "TypeScript",
      "React Query",
      "Zustand",
      "React Navigation",
      "Naver Map"
    ],
    highlights: [
      "전체 게시글·우리 동네 게시글 화면의 레이아웃·스타일과 API 연동",
      "검색·투표 기능과 학원 정보 관련 화면 구현",
      "동네 인증·재인증과 인증 완료 후 기존 화면으로 복귀하는 흐름 구현",
      "신고 기능 확장과 계정 제재에 따른 접근 제한 훅 구현",
      "학원 지도 마커 클러스터 훅과 관련 유틸리티 구현"
    ],
    overview: "동료와 함께 운영 앱에 학부모 커뮤니티를 개발했습니다. 퍼블리셔 경험을 살려 전체 게시글·우리 동네 게시글 화면의 레이아웃과 스타일, API 연동을 맡았고 검색·투표 기능도 구현했습니다. 동네 인증 후 돌아갈 경로를 상태로 관리하고, 신고 기능과 계정 제재에 따른 접근 제한 훅을 구현했습니다. 내비게이션·쿼리 구조와 인증 흐름은 동료가 맡은 영역과 구분해 작업했습니다.",
    caseStudies: [
      {
        title: "시간 제약 속에서 나눈 화면 구현 역할",
        problem: "짧은 일정 안에 게시글 화면과 관련 기능을 구현해야 했습니다.",
        solution: "퍼블리셔 경험을 바탕으로 게시글 화면의 레이아웃·스타일과 API 연동을 맡았습니다. 동료는 인증 흐름 등 복잡한 기능의 예외 상황을 고려하며 작업했습니다.",
        result: "전체 게시글·우리 동네 게시글 화면을 구현하고 검색·투표 기능을 추가했습니다.",
        flow: [
          "화면 구성",
          "UI 구현",
          "API 연동",
          "기능 확인"
        ]
      },
      {
        title: "동네 인증 후 기존 화면으로 복귀",
        problem: "동네 인증·재인증 과정에서 인증이 끝난 뒤 돌아갈 화면을 관리해야 했습니다.",
        solution: "인증 후 복귀할 경로를 상태에 담고 인증 완료 시 해당 경로로 이동하도록 연결했습니다.",
        result: "동네 인증과 재인증 이후 기존 화면으로 복귀하는 흐름을 구현했습니다.",
        flow: [
          "인증 진입",
          "복귀 경로 저장",
          "인증 완료",
          "기존 화면 이동"
        ]
      },
      {
        title: "신고 기능 확장과 제재 접근 제한",
        problem: "신고 대상의 확장과 함께 계정의 제재 상태에 따른 접근 제한을 여러 진입점에 적용해야 했습니다.",
        solution: "신고 기능을 확장하고, LOCK/BLOCK 상태에 따른 접근 제한을 공통 가드 훅으로 구현했습니다. 담당 알림 코드에는 계정 상태별 화면 분기를 추가했습니다.",
        result: "여러 진입점에서 같은 제재 가드 훅을 사용하도록 구성했습니다.",
        flow: [
          "신고",
          "제재 상태 확인",
          "공통 가드",
          "진입 제한"
        ]
      }
    ],
    image: {
      src: "/images/projects/iqoocca-community.svg",
      alt: "커뮤니티 프로젝트의 게시글·동네 인증·신고·제재 기능을 소개하는 표지"
    },
    visualLabel: "COMMUNITY · 공동 개발",
    externalLinks: iqooccaExternalLinks,
    accent: "moss"
  },
  {
    number: "02",
    slug: "sebasa",
    company: "아이쿠카",
    category: "company",
    title: "세바사 - 세상을 바꾸는 사장님",
    description: "기존 앱의 조부모 역할 확장에서 작품 감상·후원 기능을 구현한 프로젝트",
    detailDescription: "조부모의 작품 감상·후원 관련 화면과 조건 판정, 결제 복귀·AI 생성 상태 처리를 구현한 공동 개발",
    role: "Frontend Developer · 공동 개발",
    period: "2026.09 — 2026.10",
    releaseStatus: "배포 보류",
    aiWorkflow: "Claude Code 구현 보조 · 주요 로직 검토 · 조건별 실기기 테스트",
    tech: [
      "React Native",
      "TypeScript",
      "React Query",
      "Zustand",
      "React Navigation",
      "WebView"
    ],
    highlights: [
      "작품 감상·후원 관련 화면과 API 연동",
      "후원 조건·단계·부족 금액 판정을 순수 함수로 분리하고 단위 테스트 작성",
      "로그인 후 초기 화면 판정 로직과 단위 테스트 작성",
      "기존 결제 WebView에 충전 후 후원 화면으로 돌아갈 복귀 경로 추가",
      "AI 생성 상태에 따른 조건부 폴링·캐시 갱신과 조회 시간 제한 구현"
    ],
    overview: "기존 앱에 조부모 역할을 추가하는 공동 개발에서 작품 감상·후원 관련 화면과 로직을 맡았습니다. 계좌·간편 비밀번호·잔액 등 여러 상태에 따라 달라지는 후원 조건을 순수 함수로 분리하고 단위 테스트를 작성했습니다. 결제 WebView의 복귀 경로와 AI 생성 상태별 폴링·조회 시간 제한도 구현했습니다. 주요 로직을 검토하고 기능별 조건을 적어 실기기에서 확인했으며, 현재 기능 배포는 보류 중입니다.",
    caseStudies: [
      {
        title: "리뷰에서 발견한 후원 단계 누락",
        problem: "계좌·간편 비밀번호·잔액 등 여러 조건에 따라 후원 전에 필요한 단계가 달랐습니다. 사용자의 흐름을 고려하며 작업했지만, 특정 상태에서 필요한 단계가 보이지 않을 수 있다는 지적을 코드 리뷰에서 받았습니다.",
        solution: "리뷰 지적을 받아 후원 흐름을 크게 수정한 경험이 있습니다. 이 프로젝트에서는 후원 조건과 다음 단계·부족 금액 계산을 화면에서 분리한 함수와 단위 테스트도 작성했습니다. 기능별 조건을 적어 실기기에서 확인했으며, 리뷰 수정과 함수·테스트 작성의 정확한 선후 관계는 확인되지 않았습니다.",
        result: "조건 판정을 UI와 분리해 확인할 수 있도록 구성했습니다. 당시 테스트의 구체적인 상태 조합과 발견한 오류는 현재 기억하지 못해, 테스트로 모든 누락을 막았다고 단정하지 않습니다.",
        flow: [
          "계좌 상태",
          "잔액·비밀번호",
          "후원 조건 판정",
          "필요 단계"
        ]
      },
      {
        title: "기존 결제 WebView와 후원 화면 연결",
        problem: "후원 중 충전이 필요한 경우, 외부 결제 화면을 거친 뒤 후원 화면으로 돌아갈 경로가 필요했습니다.",
        solution: "기존 결제 WebView에 선택적인 복귀 경로를 전달하고, 충전 화면과 후원 화면을 연결했습니다.",
        result: "충전 완료 후 지정한 후원 화면으로 복귀하도록 구현했습니다.",
        flow: [
          "후원",
          "충전 화면",
          "복귀 경로",
          "후원 화면"
        ]
      },
      {
        title: "AI 생성 상태에 따른 재조회 관리",
        problem: "도슨트와 추천 문구 API는 생성 상태를 제공하는 방식이 달라 각각에 맞는 대기 처리가 필요했습니다.",
        solution: "도슨트는 생성 상태에 따라 조건부 폴링과 캐시 갱신을 적용했습니다. 상태 정보가 없는 추천 문구 조회에는 시간 제한을 두어 재조회를 종료하도록 구현했습니다.",
        result: "상태를 제공하는 API와 제공하지 않는 API의 재조회 조건을 나누고, 조회 종료 조건을 명시했습니다.",
        flow: [
          "생성 요청",
          "상태 확인",
          "조건부 재조회",
          "캐시 갱신·종료"
        ]
      }
    ],
    image: {
      src: "/images/projects/sebasa.png",
      alt: "조부모가 손주의 그림을 감상하고 후원하는 세바사 앱을 표현한 에디토리얼 이미지"
    },
    visualLabel: "GRANDPARENT EXPERIENCE · 배포 보류",
    externalLinks: iqooccaExternalLinks,
    accent: "moss"
  },
  {
    number: "03",
    slug: "iqoocca-backoffice",
    company: "아이쿠카",
    category: "company",
    title: "백오피스 V2 이관",
    description: "공통 UI를 만들고 담당 도메인을 React·TanStack 기반으로 이관 중인 프로젝트",
    detailDescription: "기존 관리자 웹을 동료와 함께 이관하며 목록·폼·필터 공통 UI와 담당 도메인을 구현",
    role: "Frontend Developer · 공동 개발",
    period: "2026.06 — 진행 중",
    releaseStatus: "이관 개발 중",
    aiWorkflow: "Claude Code 활용 · 주요 로직 검토 · 브라우저 동작 확인",
    tech: [
      "React 19",
      "TypeScript",
      "Vite",
      "TanStack Router",
      "TanStack Query",
      "TanStack Table",
      "Tailwind CSS",
      "Zustand"
    ],
    highlights: [
      "DataTable·폼·필터·행 액션 등 공통 UI 구현",
      "직접 만든 공통 UI를 담당 화면에 적용하고 동료 화면에서도 재사용",
      "팀의 URL 상태 규칙을 담당 목록에 적용",
      "담당 도메인의 API 응답 정규화와 데이터 연동 코드 분리",
      "입력 폼 이탈 확인·상세 새 탭 열기·조회 실패 시 다시 시도 구현",
      "단순 조회·수정은 모달, 내부 액션이 있는 상세는 페이지로 나누는 기준 제안"
    ],
    overview: "동료와 함께 React 16·MobX·jQuery 기반 관리자 웹을 React 19·TypeScript·TanStack 기반으로 이관하고 있습니다. 기존에 여러 라이브러리를 사용하며 새 페이지 작성에 불편을 느껴, 이관 초기부터 목록·폼 등 공통 UI를 통일하려고 했습니다. DataTable·폼·필터·행 액션을 구현해 담당 도메인에 적용했고 동료가 만든 화면 코드에서도 재사용됐습니다. 기준 화면은 함께 선정했으며, 팀에서 정한 URL 상태·API 규칙을 담당 화면에 적용했습니다. 주요 로직과 브라우저 동작을 직접 확인하고, 타입 검사·린트·빌드 결과는 Claude의 완료 보고로 확인했습니다.",
    caseStudies: [
      {
        title: "반복되는 목록·폼을 공통 UI로 구성",
        problem: "기존 관리자 웹에서는 여러 라이브러리를 사용해 새 페이지를 만들 때 불편이 있었습니다. 이관할 화면에서도 목록·폼·필터가 반복됐습니다.",
        solution: "이관 초기부터 공통 UI를 통일하려고 계획하고, DataTable·페이지 레이아웃·폼·필터·행 액션·토스트를 구현해 담당 화면에 적용했습니다.",
        result: "직접 만든 공통 UI가 동료가 구현한 화면 코드에서도 재사용됐습니다. DataTable의 서버사이드 페이지네이션은 동료가 추가한 부분입니다.",
        flow: [
          "반복 UI 확인",
          "공통 UI 구현",
          "담당 화면 적용",
          "동료 화면 재사용"
        ]
      },
      {
        title: "팀의 URL 상태 규칙을 담당 목록에 적용",
        problem: "담당 목록의 조회 조건을 화면 내부 상태와 별도로 URL에 남겨야 했습니다.",
        solution: "팀에서 정한 규칙에 따라 담당 목록의 필터 상태를 URL searchParams로 옮겼습니다. 규칙 설계와 화면 적용의 역할을 구분해 작업했습니다.",
        result: "담당 목록의 조회 조건을 URL에서 관리하도록 구현했습니다.",
        flow: [
          "목록 조건",
          "Search Params",
          "조회 연동",
          "URL 상태 유지"
        ]
      },
      {
        title: "담당 도메인의 API 연동 코드 분리",
        problem: "화면에서 서로 다른 API 응답을 직접 다루면 응답 처리와 UI 코드가 섞이기 쉬웠습니다.",
        solution: "팀의 데이터 레이어 구조에 맞춰 담당 도메인의 API 호출·타입·조회·변경 코드를 분리하고 응답을 정규화했습니다.",
        result: "담당 화면의 표시 로직과 API 응답 처리 코드를 분리했습니다. 공통 API 클라이언트와 타입은 동료가 만든 구조를 사용했습니다.",
        flow: [
          "API 응답",
          "도메인별 정규화",
          "조회·변경 코드",
          "화면"
        ]
      },
      {
        title: "상세 페이지와 모달을 나누는 기준 제안",
        problem: "초기에는 상세를 페이지로 구성했습니다. 브라우저로 테스트하며 단순 조회·수정에도 페이지를 이동하는 방식이 번거로울 수 있다고 판단했습니다. 동료는 후속 작업자가 같은 방식을 따를 수 있도록 통일하는 편을 선호했습니다.",
        solution: "내부 액션이나 추가 기능이 있는 상세는 페이지로, 타이틀·날짜·이미지 등 단순 조회·수정은 모달로 나누자고 제안했습니다.",
        result: "콘텐츠 영역에는 모달 구현이 적용됐습니다. 이 판단은 직접 테스트하며 예상한 사용성 문제를 바탕으로 했으며, 실제 CS 처리 속도는 측정하지 않았습니다.",
        flow: [
          "브라우저 테스트",
          "일관성 논의",
          "복잡도별 기준 제안",
          "콘텐츠 모달 적용"
        ]
      }
    ],
    image: {
      src: "/images/projects/iqoocca-backoffice.svg",
      alt: "관리자 웹 이관과 공통 UI 구현을 소개하는 백오피스 V2 프로젝트 표지"
    },
    visualLabel: "BACKOFFICE MIGRATION · 공통 UI",
    externalLinks: iqooccaExternalLinks,
    accent: "moss"
  },
  {
    number: "04",
    slug: "science-content-partner",
    company: "아이쿠카",
    category: "company",
    title: "과학 콘텐츠 파트너 연동",
    description: "외부 파트너의 과학 기사·퀴즈를 앱 WebView로 연동하고 포인트 보상 흐름을 연결 중인 프로젝트",
    detailDescription: "1회용 진입 토큰 로그인, 앱 상단 영역과 웹 스크롤 연동, 열람 상태 전달과 외부 도메인 처리를 맡은 파트너 연동",
    role: "Frontend Developer · 앱 연동 담당",
    period: "2026.11 — 진행 중",
    releaseStatus: "개발 중 · 미배포",
    aiWorkflow: "Claude Code 구현 보조 · 연동 규격 기준 검토 · 시뮬레이터·실기기 확인",
    tech: [
      "React Native",
      "TypeScript",
      "WebView",
      "React Navigation",
      "Firebase Messaging"
    ],
    highlights: [
      "전체 메뉴 진입과 1회용 진입 토큰으로 파트너 웹에 로그인하는 흐름 구현",
      "과학 기사·퀴즈 탭을 같은 WebView 안에서 전환하고 웹 주소와 탭 상태 동기화",
      "앱 상단 영역(배너·탭)을 웹 스크롤에 맞춰 함께 움직이도록 연동",
      "앱 상태를 웹에 전달해 열람 시간 측정 조건 보조",
      "본인인증·보안 확인 도메인과 Android intent 주소를 앱에서 처리",
      "연동 화면에서 받은 포인트 푸시를 배너 대신 토스트로 표시"
    ],
    overview: "외부 파트너의 과학 기사·퀴즈를 앱에서 보고 포인트를 받는 연동에서 앱 쪽 화면을 맡았습니다. 연동 규격서를 기준으로 화면 진입마다 1회용 토큰을 발급해 파트너 웹에 로그인하고, 기사·퀴즈 탭과 앱 상단 영역을 웹 화면과 함께 동작하도록 구현했습니다. 열람 시간 측정을 위한 앱 상태 전달, 외부 도메인 처리, 연동 화면의 포인트 푸시 표시도 구현했습니다. 보상 푸시 정책이 바뀌어 처음 추가한 알림 분류와 딥링크는 되돌렸고, 외부 브라우저 이메일 인증 복귀처럼 앱만으로 해결할 수 없는 부분은 파트너에 요청했습니다. 현재 개발 중이며 배포 전입니다.",
    caseStudies: [
      {
        title: "1회용 진입 토큰과 로그인 유지",
        problem: "화면에 다시 들어올 때마다 파트너 웹 로그인이 풀렸습니다. 토큰을 앱에 저장해 재사용하는 방법도 검토했지만, 규격상 진입 토큰은 한 번 쓰면 만료되고 재사용하면 보상이 누락될 수 있었습니다.",
        solution: "진입마다 새 토큰을 발급하는 구조는 유지하고, 원인을 WebView가 로그인 쿠키를 남기지 않는 설정에서 찾아 해제했습니다.",
        result: "시뮬레이터에서 재진입과 앱 재시작 후에도 로그인이 유지되는 것을 확인했습니다.",
        flow: [
          "토큰 발급",
          "진입 URL",
          "파트너 로그인",
          "쿠키 유지"
        ]
      },
      {
        title: "앱 상단 영역과 웹 스크롤을 한 화면처럼",
        problem: "시안은 배너·탭과 웹 화면이 함께 스크롤되는 구조였습니다. 처음에는 앱 스크롤 안에서 WebView 높이를 문서 높이에 맞췄지만, 높이가 잘리는 문제가 있었고 웹 안의 탭 이동처럼 웹 스크롤·고정 요소에 의존하는 동작과 맞지 않았습니다.",
        solution: "스크롤은 웹에 맡기고, 앱 상단 영역을 WebView 위에 겹쳐 웹 스크롤만큼 밀어 올렸습니다. 웹 문서에 상단 여백을 주고, 진입 직후 고정되는 웹 탭 헤더와 전체 화면 팝업의 위치를 보정했습니다.",
        result: "웹의 스크롤 동작을 유지하면서 앱 상단 영역이 함께 움직이도록 구현하고 실기기에서 확인했습니다.",
        flow: [
          "웹 스크롤",
          "스크롤 위치",
          "상단 영역 이동",
          "여백·팝업 보정"
        ]
      },
      {
        title: "열람 시간 측정을 위한 앱 상태 전달",
        problem: "파트너는 웹의 화면 표시 상태로 기사 열람 시간을 쟀습니다. 하지만 Android WebView는 앱이 백그라운드로 가도 일시정지되지 않았고, iOS는 제어센터·앱 전환 중에도 웹이 보이는 상태로 남았습니다.",
        solution: "웹의 표시 상태를 바꾸는 대신, 앱 상태가 바뀔 때마다 웹에 이벤트로 알리고 첫 로드 전에 초기값을 넣었습니다. 파트너에는 두 상태가 모두 표시 중일 때만 시간을 누적하도록 회신했습니다.",
        result: "앱 쪽 전달은 구현했고, 실기기 확인과 파트너 반영은 남아 있습니다.",
        status: "in-progress",
        flow: [
          "앱 상태 변화",
          "웹 이벤트",
          "표시 상태 확인",
          "열람 시간 누적"
        ]
      }
    ],
    image: {
      src: "/images/projects/science-content-partner.svg",
      alt: "외부 파트너의 과학 기사·퀴즈 WebView 연동을 소개하는 프로젝트 표지"
    },
    visualLabel: "PARTNER WEBVIEW · 개발 중",
    externalLinks: iqooccaExternalLinks,
    accent: "moss"
  },
  {
    number: "05",
    slug: "pawmi",
    category: "independent",
    title: "포우미",
    description: "건강 기록·관리 일정·자연어 입력을 연결한 반려동물 관리 앱",
    detailDescription: "Expo 앱과 Supabase, 자연어 일정 분석을 연결해 단독 개발한 개인 MVP",
    role: "Frontend Developer · 개인 개발",
    period: "2026.09 — 2026.10",
    releaseStatus: "MVP 완료 · 개발·테스트 중 · 출시 보류",
    tech: [
      "React Native",
      "Expo",
      "TypeScript",
      "Expo Router",
      "Zustand",
      "Supabase",
      "OpenAI API"
    ],
    highlights: [
      "반려동물 프로필과 건강 기록·관리 일정 기능 단독 구현",
      "Supabase 데이터 저장과 반복 일정·완료 처리 연동",
      "Edge Function을 통한 자연어 일정 분석 구현",
      "로컬 알림 예약·취소와 일정 이동 연동",
      "회원 탈퇴와 정책 페이지 구현"
    ],
    overview: "반려동물의 건강 기록과 관리 일정을 다루는 앱을 단독 개발했습니다. Expo 기반 화면과 Supabase 데이터 처리를 연결하고, 자연어로 입력한 일정을 분석하는 Edge Function을 구현했습니다. 반복 일정과 로컬 알림, 회원 탈퇴·정책 페이지도 구성했습니다. MVP 구현 후 개발·테스트 단계에서 출시 관련 비용으로 잠시 멈춘 상태이며, 아직 스토어에 출시하지 않았습니다.",
    caseStudies: [
      {
        title: "건강 기록과 관리 일정을 한 앱에 구성",
        problem: "프로필·건강 기록·관리 일정을 앱 화면과 데이터 저장 흐름으로 연결해야 했습니다.",
        solution: "Expo로 기록·일정 화면을 만들고 Supabase를 연동했습니다. 반복 일정과 완료 처리, 로컬 알림 예약·취소 기능을 구현했습니다.",
        result: "개인 MVP에 건강 기록과 일정 관리 기능을 구성했습니다. 현재 개발·테스트 단계이며 운영 지표는 없습니다.",
        flow: [
          "프로필",
          "건강 기록",
          "관리 일정",
          "로컬 알림"
        ]
      },
      {
        title: "자연어 입력을 일정 분석에 연결",
        problem: "입력한 문장을 분석해 일정 생성에 활용하는 기능이 필요했습니다.",
        solution: "앱의 자연어 입력을 Supabase Edge Function에 연결하고 OpenAI API를 호출해 일정을 분석하도록 구현했습니다.",
        result: "앱 입력과 일정 분석을 연결했습니다. 실제 사용자의 정확도·처리 시간은 측정하지 않았습니다.",
        flow: [
          "자연어 입력",
          "Edge Function",
          "일정 분석",
          "앱 연동"
        ]
      }
    ],
    image: {
      src: "/images/projects/pawmi.svg",
      alt: "포우미 MVP의 건강 기록·관리 일정·자연어 입력 기능 구성도. 실제 앱 화면은 아닙니다."
    },
    accent: "sand"
  },
  {
    number: "06",
    slug: "reungreung",
    category: "independent",
    title: "릉릉",
    description: "날씨와 위치 데이터를 활용한 경주 관광 탐색 서비스",
    detailDescription: "공공 데이터를 검증해 여행 맥락으로 연결한 경주 관광 앱",
    role: "Frontend Developer · Team Project",
    period: "2026.05 — 2026.08",
    releaseStatus: "출시 여부 미확인",
    aiWorkflow: "Claude Code 활용 · API 검증 · 실기기 디버깅",
    tech: [
      "React Native",
      "Expo",
      "TypeScript",
      "Expo Router",
      "Zustand",
      "React Query"
    ],
    highlights: [
      "앱 진입 가드와 온보딩 상태 관리 구현",
      "날씨 기반 실내·실외 판정과 관광지 추천 기능 구현",
      "공공 API 조회 결과 비교와 누락 조사 문서화",
      "제공기관별 API 성공 코드 차이를 반영한 응답 판정 수정",
      "상세 화면 파라미터 전달과 스켈레톤 로딩 UI 구현",
      "기존 자료를 참고해 Claude와 라이팅 원칙을 정리하고 작업 규칙에 반영"
    ],
    overview: "React Native·Expo 기반 경주 관광 앱을 만든 공모전 팀 프로젝트입니다. 앱 진입 상태와 관광지 추천 기능을 구현하고, 공공 API 조회 결과의 누락과 제공기관별 응답 규격 차이를 조사했습니다. 상세 화면의 파라미터 전달과 스켈레톤을 구현했으며, 기획·디자인도 개발자가 함께 진행하는 환경에서 놓치기 쉬운 문구 기준을 기존 자료와 Claude를 활용해 정리했습니다. 출시 여부와 성능 개선 수치는 현재 확인되지 않아 결과로 제시하지 않습니다.",
    screenshots: [
      {
        src: "/images/screens/onestore_guide_01.png",
        alt: "날씨와 도보 거리를 함께 보여주는 릉릉의 장소 탐색 화면",
        title: "날씨 기반 장소 탐색",
        caption: "현재 위치 주변의 장소를 날씨, 거리, 장소 유형과 함께 비교합니다."
      },
      {
        src: "/images/screens/onestore_guide_02.png",
        alt: "천마총 정보와 오디오 가이드를 제공하는 릉릉 장소 상세 화면",
        title: "장소 상세와 오디오 가이드",
        caption: "장소 정보와 도보 거리, 문화 해설 오디오를 한 화면에서 제공합니다."
      },
      {
        src: "/images/screens/onestore_guide_03.png",
        alt: "경주 관광지를 지도 위에서 탐색하는 릉릉 지도 화면",
        title: "지도 탐색",
        caption: "카테고리별 관광지를 현재 위치와 함께 지도에서 탐색합니다."
      },
      {
        src: "/images/screens/onestore_guide_04.png",
        alt: "담은 장소의 방문 순서와 도보 시간을 편집하는 릉릉 시간표 화면",
        title: "시간표 편집",
        caption: "담은 장소의 순서를 바꾸고 구간별 도보 시간과 거리를 확인합니다."
      },
      {
        src: "/images/screens/onestore_guide_05.png",
        alt: "저장한 장소의 방문 순서와 전체 동선을 보여주는 릉릉 지도 화면",
        title: "여행 동선 확인",
        caption: "시간표에 담은 순서와 전체 이동 거리, 경로를 지도에서 확인합니다."
      }
    ],
    caseStudies: [
      {
        title: "앱 진입 조건과 저장 상태 관리",
        problem: "앱 시작 시 저장 상태 복원과 현재 권한 상태를 확인하고 필요한 단계를 판단해야 했습니다.",
        solution: "Expo Router·Zustand를 사용해 앱 진입 상태를 관리하고, 순수 함수로 첫 미완료 단계를 결정하도록 구성했습니다.",
        result: "진입 조건 판정을 화면에서 분리하고 저장 상태와 현재 권한을 확인한 뒤 다음 단계를 정하도록 구현했습니다.",
        flow: [
          "저장 상태 복원",
          "현재 권한 확인",
          "진입 조건 판정",
          "다음 단계"
        ]
      },
      {
        title: "공공 API 조회 결과와 응답 규격 검증",
        problem: "조회 방식에 따라 관광지 결과가 달랐고, 제공기관별 성공 코드 차이도 응답 판정에 반영해야 했습니다.",
        solution: "조회 방식별 결과를 비교해 누락을 문서화하고, 관광·날씨 API의 성공 코드 차이에 맞춰 판정 로직을 수정했습니다.",
        result: "조회 방식 선택의 근거를 문서로 남기고 서로 다른 성공 응답을 구분해 처리하도록 수정했습니다.",
        flow: [
          "조회 결과 비교",
          "누락 문서화",
          "응답 규격 확인",
          "판정 수정"
        ]
      },
      {
        title: "상세 화면의 로딩 상태 구분",
        problem: "상세 화면 진입 시 데이터를 불러오는 상태와 정보가 없는 상태를 구분해야 했습니다.",
        solution: "목록의 정보를 상세 화면 파라미터로 전달하고 스켈레톤 로딩 UI를 구현했습니다.",
        result: "상세 진입에 필요한 정보 전달과 로딩 중 화면 표현을 구성했습니다.",
        flow: [
          "목록 정보",
          "상세 파라미터",
          "스켈레톤",
          "조회 결과"
        ]
      },
      {
        title: "개발자가 함께 만드는 화면의 라이팅 기준",
        problem: "기획·디자인을 개발자가 함께 진행하면서 문구의 세부 기준과 언어 톤을 놓치는 부분이 있었습니다.",
        solution: "기존 자료를 검색해 Claude와 라이팅 원칙을 정리했습니다. 다음 행동을 예측할 수 있는 표현, 불필요한 단어 제거, 권하는 말투 등 문구 점검 기준을 작업 규칙과 프롬프트에 반영했습니다.",
        result: "화면 문구를 작성할 때 함께 참고할 기준을 남겨 언어 톤을 맞추도록 했습니다.",
        flow: [
          "자료 조사",
          "원칙 정리",
          "작업 규칙 반영",
          "문구 점검"
        ]
      }
    ],
    image: {
      src: "/images/projects/reungreung.png",
      alt: "경주 도보 여행 플래너 릉릉을 표현한 에디토리얼 이미지"
    },
    accent: "sand"
  }
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(project: Project) {
  const index = projects.findIndex(({ slug }) => slug === project.slug);
  return projects[(index + 1) % projects.length];
}
