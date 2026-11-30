import { describe, expect, it } from "vitest";

import { getNextProject, getProjectBySlug, projects } from "./projects";

describe("projects", () => {
  it("contains the six projects in portfolio sequence", () => {
    expect(projects).toHaveLength(6);
    expect(projects.map(({ number, slug }) => ({ number, slug }))).toEqual([
      { number: "01", slug: "iqoocca-community" },
      { number: "02", slug: "sebasa" },
      { number: "03", slug: "iqoocca-backoffice" },
      { number: "04", slug: "science-content-partner" },
      { number: "05", slug: "pawmi" },
      { number: "06", slug: "reungreung" },
    ]);
  });

  it("contains complete detail-page content", () => {
    for (const project of projects) {
      expect(project.overview.length).toBeGreaterThan(40);
      expect(project.highlights.length).toBeGreaterThanOrEqual(4);
      expect(project.caseStudies.length).toBeGreaterThanOrEqual(2);
      expect(project.image.alt.length).toBeGreaterThan(10);
    }
  });

  it("finds a project by slug and returns undefined for unknown projects", () => {
    expect(getProjectBySlug("reungreung")?.title).toBe("릉릉");
    expect(getProjectBySlug("not-a-project")).toBeUndefined();
  });

  it("keeps the reungreung case studies and existing app screens", () => {
    const reungreung = getProjectBySlug("reungreung");

    expect(reungreung?.caseStudies).toHaveLength(4);
    expect(reungreung?.caseStudies.every(({ result }) => Boolean(result))).toBe(true);
    expect(reungreung?.screenshots?.map(({ src, title }) => ({ src, title }))).toEqual([
      { src: "/images/screens/onestore_guide_01.png", title: "날씨 기반 장소 탐색" },
      { src: "/images/screens/onestore_guide_02.png", title: "장소 상세와 오디오 가이드" },
      { src: "/images/screens/onestore_guide_03.png", title: "지도 탐색" },
      { src: "/images/screens/onestore_guide_04.png", title: "시간표 편집" },
      { src: "/images/screens/onestore_guide_05.png", title: "여행 동선 확인" },
    ]);
  });

  it("merges the 아이쿠카 work into a single operating-app extension project", () => {
    const sebasa = getProjectBySlug("sebasa");

    expect(sebasa?.company).toBe("아이쿠카");
    expect(sebasa?.category).toBe("company");
    expect(sebasa?.caseStudies).toHaveLength(3);
    expect(sebasa?.metrics).toBeUndefined();

    expect(getProjectBySlug("iqoocca-art-gallery")).toBeUndefined();
    expect(getProjectBySlug("sebasa-grandparent")).toBeUndefined();
    expect(getProjectBySlug("reungreung")?.category).toBe("independent");
  });

  it("frames the merged project as an extension of the existing app, not a new one", () => {
    const sebasa = getProjectBySlug("sebasa");

    expect(sebasa?.overview).toContain("기존 앱에 조부모 역할을 추가");
    expect(sebasa?.caseStudies[0].title).toBe("리뷰에서 발견한 후원 단계 누락");
    expect(JSON.stringify(sebasa)).not.toContain("신규 모바일 앱");
  });

  it("shows the backoffice migration as ongoing without unverified metric badges", () => {
    const backoffice = getProjectBySlug("iqoocca-backoffice");
    expect(backoffice?.company).toBe("아이쿠카");
    expect(backoffice?.category).toBe("company");
    expect(backoffice?.period).toBe("2026.06 — 진행 중");
    expect(backoffice?.releaseStatus).toBe("이관 개발 중");
    expect(backoffice?.metrics).toBeUndefined();
  });

  it("finds the next project from the data order and wraps around", () => {
    expect(getNextProject(projects[0]).slug).toBe("sebasa");
    expect(getNextProject(projects[1]).slug).toBe("iqoocca-backoffice");
    expect(getNextProject(projects[2]).slug).toBe("science-content-partner");
    expect(getNextProject(projects[3]).slug).toBe("pawmi");
    expect(getNextProject(projects[4]).slug).toBe("reungreung");
    expect(getNextProject(projects[5]).slug).toBe("iqoocca-community");
  });

  it("documents the community build as its own 아이쿠카 project", () => {
    const community = getProjectBySlug("iqoocca-community");

    expect(community?.company).toBe("아이쿠카");
    expect(community?.category).toBe("company");
    expect(community?.caseStudies).toHaveLength(3);
    expect(community?.caseStudies.every(({ result }) => Boolean(result))).toBe(true);
    expect(community?.metrics).toBeUndefined();
  });

  it("connects every 아이쿠카 project to the public company and App Store pages", () => {
    const companyProjects = projects.filter(({ company }) => company === "아이쿠카");

    expect(companyProjects).toHaveLength(4);
    for (const project of companyProjects) {
      expect(project.externalLinks).toEqual([
        { label: "아이쿠카 공식 웹사이트", href: "https://www.iqoocca.ai/" },
        {
          label: "App Store에서 아이쿠카 보기",
          href: "https://apps.apple.com/kr/app/%EC%95%84%EC%9D%B4%EC%BF%A0%EC%B9%B4/id1500709264",
        },
      ]);
      expect(project.visualLabel).toBeTruthy();
    }

    expect(getProjectBySlug("reungreung")?.externalLinks).toBeUndefined();
  });

  it("distinguishes release states and AI implementation assistance", () => {
    const sebasa = getProjectBySlug("sebasa");
    const backoffice = getProjectBySlug("iqoocca-backoffice");
    const reungreung = getProjectBySlug("reungreung");

    expect(sebasa?.aiWorkflow).toContain("Claude Code");
    expect(sebasa?.releaseStatus).toBe("배포 보류");
    expect(backoffice?.aiWorkflow).toContain("Claude Code");
    expect(backoffice?.releaseStatus).toBe("이관 개발 중");
    expect(reungreung?.aiWorkflow).toContain("Claude Code");
    expect(reungreung?.releaseStatus).toBe("출시 여부 미확인");

    expect(getProjectBySlug("pawmi")?.releaseStatus).toContain("출시 보류");
    expect(getProjectBySlug("pawmi")?.category).toBe("independent");
  });

  it("keeps the science content partner anonymous and unreleased", () => {
    const partner = getProjectBySlug("science-content-partner");

    expect(partner?.company).toBe("아이쿠카");
    expect(partner?.category).toBe("company");
    expect(partner?.releaseStatus).toBe("개발 중 · 미배포");
    expect(partner?.aiWorkflow).toContain("Claude Code");
    expect(partner?.caseStudies).toHaveLength(3);
    expect(partner?.metrics).toBeUndefined();
  });

  it("does not contain fabricated or forbidden project content", () => {
    const content = JSON.stringify(projects);
    expect(content).not.toContain("WeSeed");
    expect(content).not.toContain("Coming Soon");
    expect(content).not.toContain("Placeholder");
  });
});
