"use client";

import { useRef, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";

import { ProfileSidebar } from "./ProfileSidebar";

const tabs = [
  { id: "about", label: "About", hash: "about" },
  { id: "resume", label: "Resume", hash: "experience" },
  { id: "portfolio", label: "Portfolio", hash: "work" },
  { id: "contact", label: "Contact", hash: "contact" },
] as const;
type Tab = typeof tabs[number]["id"];

function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  return () => { window.removeEventListener("hashchange", callback); window.removeEventListener("popstate", callback); };
}
function snapshot(): Tab {
  return tabs.find((tab) => `#${tab.hash}` === window.location.hash)?.id ?? "about";
}
function serverSnapshot(): Tab { return "about"; }

export function PortfolioWorkspace(panels: Record<Tab, ReactNode>) {
  const active = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const content = useRef<HTMLElement | null>(null);

  function select(index: number, focus = false) {
    window.history.replaceState(null, "", `#${tabs[index].hash}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    content.current?.scrollIntoView?.({ block: "start", behavior: "instant" });
    if (focus) buttons.current[index]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (index + tabs.length - 1) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault();
    select(next, true);
  }

  return (
    <div className="portfolio-layout">
      <ProfileSidebar />
      <main className="content-panel" ref={content}>
        <nav className="panel-navigation" aria-label="주요 메뉴">
          <div role="tablist" aria-label="포트폴리오 메뉴">
            {tabs.map((tab, index) => <button key={tab.id} ref={(element) => { buttons.current[index] = element; }} type="button" role="tab" id={`tab-${tab.id}`} aria-controls={`panel-${tab.id}`} aria-selected={active === tab.id} tabIndex={active === tab.id ? 0 : -1} onClick={() => select(index)} onKeyDown={(event) => onKeyDown(event, index)}>{tab.label}</button>)}
          </div>
        </nav>
        {tabs.map((tab) => <div key={tab.id} className="tab-panel" role="tabpanel" id={`panel-${tab.id}`} aria-labelledby={`tab-${tab.id}`} tabIndex={0} hidden={active !== tab.id}>{panels[tab.id]}</div>)}
      </main>
    </div>
  );
}
