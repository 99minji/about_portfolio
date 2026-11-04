import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { SelectedWork } from "@/components/sections/SelectedWork";

import { PortfolioWorkspace } from "./PortfolioWorkspace";

function renderWorkspace() {
  return render(<PortfolioWorkspace about={<h2>About Me</h2>} resume={<h2>Experience</h2>} portfolio={<SelectedWork />} contact={<h2>Contact Me</h2>} />);
}

describe("portfolio workspace", () => {
  beforeEach(() => window.history.replaceState(null, "", "/"));

  it("switches visible content without leaving the profile or exposing other panels", () => {
    renderWorkspace();
    expect(screen.getByRole("heading", { name: "About Me" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Experience" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Resume" }));
    expect(screen.getByRole("heading", { name: "Experience" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "About Me" })).not.toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Resume" })).toHaveAttribute("aria-selected", "true");
    expect(window.location.hash).toBe("#experience");
    expect(screen.getByRole("complementary", { name: "프로필" })).toBeInTheDocument();
  });

  it("supports keyboard navigation and returning directly to the portfolio hash", () => {
    window.history.replaceState(null, "", "/#work");
    renderWorkspace();
    const portfolio = screen.getByRole("tab", { name: "Portfolio" });
    expect(portfolio).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(portfolio, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Contact" })).toHaveFocus();
    expect(screen.getByRole("heading", { name: "Contact Me" })).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("tab", { name: "Contact" }), { key: "Home" });
    expect(screen.getByRole("heading", { name: "About Me" })).toBeInTheDocument();
  });

  it("filters project cards and restores all projects", () => {
    renderWorkspace();
    fireEvent.click(screen.getByRole("tab", { name: "Portfolio" }));
    const panel = screen.getByRole("tabpanel", { name: "Portfolio" });
    expect(within(panel).getAllByRole("link", { name: /프로젝트 보기/ })).toHaveLength(5);
    fireEvent.click(within(panel).getByRole("button", { name: "Web development" }));
    expect(within(panel).getAllByRole("link", { name: /프로젝트 보기/ })).toHaveLength(1);
    expect(within(panel).getByRole("link", { name: /백오피스 V2 이관/ })).toHaveAttribute("href", "/projects/iqoocca-backoffice");
    fireEvent.click(within(panel).getByRole("button", { name: "Applications" }));
    expect(within(panel).getAllByRole("link", { name: /프로젝트 보기/ })).toHaveLength(4);
    fireEvent.click(within(panel).getByRole("button", { name: /^All$/ }));
    expect(within(panel).getAllByRole("link", { name: /프로젝트 보기/ })).toHaveLength(5);
  });

  it("opens the profile contacts using the small-screen disclosure", () => {
    renderWorkspace();
    const button = screen.getByRole("button", { name: "연락처 보기" });
    expect(button).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "rnalswl96@naver.com" })).toHaveAttribute("href", "mailto:rnalswl96@naver.com");
  });
});
