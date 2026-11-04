"use client";

import { useState } from "react";

import { ProjectListItem } from "@/components/project/ProjectListItem";
import { projects } from "@/data/projects";

const filters = ["All", "Applications", "Web development"] as const;

export function SelectedWork() {
  const [filter, setFilter] = useState<typeof filters[number]>("All");
  const visible = projects.filter((project) => filter === "All" || (filter === "Applications" ? project.tech.includes("React Native") : !project.tech.includes("React Native")));
  return (
    <section className="work-section" id="work">
      <h2 className="page-title">Portfolio</h2>
      <div className="project-filters" role="group" aria-label="프로젝트 종류">
        {filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
      </div>
      <div className="project-grid">
        {visible.map((project) => <ProjectListItem project={project} key={project.slug} />)}
      </div>
    </section>
  );
}
