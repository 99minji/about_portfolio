import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";

const skillGroups = [
  { label: "Frontend", values: ["React", "TypeScript", "JavaScript", "React Native", "Expo"] },
  { label: "State / Data", values: ["React Query", "Zustand"] },
  { label: "UI", values: ["HTML", "CSS", "SCSS", "Tailwind CSS", "Responsive UI"] },
  {
    label: "AI-assisted Development",
    values: ["Claude Code", "구현 보조", "주요 로직 검토", "조건별 실기기 테스트"],
  },
  { label: "Tools", values: ["Git", "GitHub", "Figma"] },
] as const;

export function About() {
  return (
    <section className="about-section shell" id="about">
      <Reveal>
        <SectionHeading title="About" />
      </Reveal>
      <div className="about-grid">
        <Reveal className="about-copy">
          <p>좋은 사용자 경험은 화면과 데이터의 흐름이 자연스럽게 연결될 때 만들어진다고 생각합니다.</p>
          <p>
            단순히 UI를 구현하는 데서 그치지 않고, 화면이 어떤 데이터와 연결되고 상태에 따라 어떻게 달라져야 하는지 고민하며 기능을 구현합니다.
          </p>
          <p>
            퍼블리셔 경험을 바탕으로 React와 React Native의 화면과 기능을 구현합니다. 운영 앱의 기능 확장과 관리자 웹 이관에 참여하며, 반복되는 목록·폼을 공통 UI로 구성해 함께 사용하도록 만들었습니다.
          </p>
          <p>
            Claude Code를 기획 점검과 구현에 활용하고, 주요 로직과 기능별 조건에 따른 실기기 동작을 직접 확인합니다. 타입 검사·린트·빌드 결과는 도구의 완료 보고로 확인해 왔습니다.
          </p>
          <p>결정과 진행 상황을 미리 공유하고 함께 논의하는 협업을 선호하며, 한 기능의 설계부터 구현·검증·출시까지 책임지는 경험을 넓히고 싶습니다.</p>
          <p>작은 기능 하나라도 왜 이런 구조와 방식으로 구현했는지 설명할 수 있는 개발자가 되는 것을 중요하게 생각합니다.</p>
        </Reveal>
        <Reveal className="skills" aria-label="기술 스택">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.label}>
              <h3>{group.label}</h3>
              <p>{group.values.join(" · ")}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
