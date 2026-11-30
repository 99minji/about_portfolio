import type { Experience } from "@/types/portfolio";

export const experiences: Experience[] = [
  {
    company: "아이쿠카",
    period: "2025 — Present",
    role: "Frontend Developer",
    description:
      "React Native 앱의 커뮤니티·조부모 역할 확장·외부 파트너 콘텐츠 연동과 관리자 웹 유지보수·이관에 참여하고 있습니다.",
    responsibilities: [
      "커뮤니티 공동 개발: 게시글 화면·API 연동과 동네 인증 복귀·신고·제재 가드 구현",
      "조부모 역할 확장: 작품 감상·후원 관련 기능 구현, 현재 배포 보류",
      "후원 조건·초기 화면 판정 로직을 순수 함수로 분리하고 단위 테스트 작성",
      "결제 WebView 복귀와 AI 생성 상태에 따른 폴링·조회 시간 제한 구현",
      "기존 관리자 웹의 개인정보 다운로드 승인 컴포넌트·목록 쿼리 상태 훅 구현",
      "관리자 웹 이관: 공통 DataTable·폼·필터와 담당 도메인 구현, 현재 개발 중",
      "외부 파트너 과학 콘텐츠 연동: 1회용 토큰 로그인·WebView 스크롤 연동·앱 상태 전달 구현, 현재 개발 중",
      "Claude Code 활용 구현과 주요 로직 검토·조건별 실기기 테스트",
    ],
    projects: [
      { title: "커뮤니티", href: "/projects/iqoocca-community" },
      { title: "세바사 - 세상을 바꾸는 사장님", href: "/projects/sebasa" },
      { title: "백오피스 V2 이관", href: "/projects/iqoocca-backoffice" },
      { title: "과학 콘텐츠 파트너 연동", href: "/projects/science-content-partner" },
    ],
  },
  {
    company: "(주)위사",
    period: "2021.03 — 2024.06",
    role: "Web Publisher · CX/UX",
    description:
      "솔루션 기반 창업 고객사의 스킨을 제작·유지보수하고, 퍼블리싱 자산과 협업 프로세스를 함께 정리했습니다.",
    responsibilities: [
      "회사 공식 웹사이트 신규 제작과 반응형 퍼블리싱",
      "HTML·SCSS·jQuery 기반 맞춤형 스킨 제작과 반응형 UI 유지보수",
      "클래스 네이밍 표준화와 공통 클래스 정리로 유사 스킨 작업 속도 단축",
      "코드 교육 자료와 스타일 가이드 문서화로 고객사 문의·디자인 수정 대응 단축",
      "CSS 라이브러리 개선과 불필요한 스크립트 제거로 페이지 로딩 속도 개선",
      "신규 솔루션 템플릿(PC·모바일·반응형) 공통 요소 모듈화와 작업 흐름 체계화",
    ],
    projects: [
      { title: "위사 공식 웹사이트", href: "https://www.wisa.co.kr/" },
      { title: "아임부스터 솔루션 템플릿", href: "https://iambooster.mywisa.com/_manage/#/" },
    ],
  },
];
