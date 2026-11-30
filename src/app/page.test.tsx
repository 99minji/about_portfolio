import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import Home from "./page";

describe("Home", () => {
  beforeEach(() => window.history.replaceState(null, "", "/"));

  it("opens the About panel with the profile and four navigation tabs", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: /^구민지$/ })).toBeInTheDocument();
    expect(screen.getAllByRole("tab")).toHaveLength(4);
    expect(screen.getByRole("heading", { name: "About Me" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "What I'm Doing" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Skills" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Portfolio" })).not.toBeInTheDocument();
  });

  it("shows six company and independent project links in Portfolio", () => {
    render(<Home />);
    fireEvent.click(screen.getByRole("tab", { name: "Portfolio" }));
    const panel = screen.getByRole("tabpanel", { name: "Portfolio" });
    const links = within(panel).getAllByRole("link", { name: /프로젝트 보기/ });
    expect(links).toHaveLength(6);
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/projects/iqoocca-community", "/projects/sebasa", "/projects/iqoocca-backoffice", "/projects/science-content-partner", "/projects/pawmi", "/projects/reungreung",
    ]);
    expect(within(panel).getByRole("heading", { name: "포우미" })).toBeInTheDocument();
  });

  it("shows the company experience and its project links in Resume", () => {
    render(<Home />);
    fireEvent.click(screen.getByRole("tab", { name: "Resume" }));
    expect(screen.getByRole("heading", { name: "Experience" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /세바사 - 세상을 바꾸는 사장님/ })).toHaveAttribute("href", "/projects/sebasa");
    expect(screen.getByRole("link", { name: /백오피스 V2 이관/ })).toHaveAttribute("href", "/projects/iqoocca-backoffice");
  });

  it("keeps external employer links opening in a new tab", () => {
    render(<Home />);
    fireEvent.click(screen.getByRole("tab", { name: "Resume" }));
    const link = screen.getByRole("link", { name: /위사 공식 웹사이트/ });
    expect(link).toHaveAttribute("href", "https://www.wisa.co.kr/");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer");
  });

  it("provides real email and GitHub contacts without an inert form", () => {
    render(<Home />);
    fireEvent.click(screen.getByRole("tab", { name: "Contact" }));
    const panel = screen.getByRole("tabpanel", { name: "Contact" });
    expect(within(panel).getByRole("link", { name: /Email/ })).toHaveAttribute("href", "mailto:rnalswl96@naver.com");
    expect(within(panel).getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", "https://github.com/99minji");
    expect(within(panel).queryByRole("textbox")).not.toBeInTheDocument();
  });

  it("retains the honest distinction between direct review and tool completion reports", () => {
    render(<Home />);
    expect(screen.getByText(/타입 검사·린트·빌드 결과는 도구의 완료 보고로 확인/)).toBeInTheDocument();
    expect(screen.queryByText(/WeSeed|Coming Soon|배포 검증/)).not.toBeInTheDocument();
  });
});
