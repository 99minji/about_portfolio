import Image from "next/image";

import { Icon } from "@/components/portfolio/Icon";

const services = [
  { icon: "phone", title: "앱 기능 개발", description: "React Native로 화면과 API를 연결하고, 기능별 조건에 맞는 동작을 구현합니다." },
  { icon: "code", title: "웹 개발", description: "React 기반 관리자 웹을 유지보수하고, 새로운 스택으로 이관하는 작업에 참여합니다." },
  { icon: "layers", title: "공통 UI 구현", description: "반복되는 목록·폼·필터를 함께 사용할 수 있는 컴포넌트로 구성합니다." },
  { icon: "spark", title: "AI 활용과 검토", description: "Claude Code로 구현을 보조받고, 주요 로직과 조건별 실기기 동작을 확인합니다." },
] as const;
const skills = [
  { name: "React", image: "/assets/icon/skills/icon-react.png" },
  { name: "React Native", image: "/assets/icon/skills/icon-react.png" },
  { name: "JavaScript", image: "/assets/icon/skills/icon-js.png" },
  { name: "TypeScript", mark: "TS", color: "#3178c6" },
  { name: "HTML", image: "/assets/icon/skills/icon-html.png" },
  { name: "CSS", image: "/assets/icon/skills/icon-css.png" },
  { name: "SCSS", image: "/assets/icon/skills/icon-sass.png" },
  { name: "Expo", mark: "EX", color: "#f0f0f0" },
] as const;

export function About() {
  return (
    <section id="about" className="about-section">
      <h2 className="page-title">About Me</h2>
      <div className="about-copy">
        <p>React와 React Native로 웹·앱 기능을 구현하고, 반복되는 관리 화면을 공통 UI로 정리하는 프론트엔드 개발자 구민지입니다.</p>
        <p>퍼블리셔 경험을 바탕으로 화면과 기능별 조건을 함께 살핍니다. 운영 앱의 커뮤니티·조부모 역할 확장과 관리자 웹 유지보수·이관에 참여했고, 개인 프로젝트에서는 앱과 Supabase, 자연어 일정 분석 기능을 연결한 MVP를 구현했습니다.</p>
        <p>결정과 진행 상황을 미리 공유하고 함께 논의하는 협업을 선호합니다. 한 기능의 설계부터 구현·검증·출시까지 책임지는 경험을 넓히고 싶습니다.</p>
      </div>
      <h3 className="section-title">What I&apos;m Doing</h3>
      <div className="service-grid">
        {services.map((service) => <article className="service-card" key={service.title}><Icon name={service.icon} /><div><h4>{service.title}</h4><p>{service.description}</p></div></article>)}
      </div>
      <h3 className="section-title">Skills</h3>
      <ul className="skill-tiles" aria-label="주요 사용 기술">
        {skills.map((skill) => <li key={skill.name}>{"image" in skill ? <Image src={skill.image} alt="" width={50} height={50} /> : <span className="skill-mark" style={{ color: skill.color }}>{skill.mark}</span>}<span>{skill.name}</span></li>)}
      </ul>
      <div className="additional-skills"><p><strong>State & Data</strong>React Query · Zustand · Supabase</p><p><strong>UI & Tools</strong>Tailwind CSS · Git · GitHub · Figma</p></div>
      <div className="working-note"><h3>How I Work</h3><p>Claude Code를 기획 점검과 구현에 활용하고, 주요 로직과 기능별 조건에 따른 실기기 동작을 직접 확인합니다. 타입 검사·린트·빌드 결과는 도구의 완료 보고로 확인해 왔습니다.</p></div>
    </section>
  );
}
