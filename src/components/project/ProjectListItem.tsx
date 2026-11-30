import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/types/portfolio";

export function ProjectListItem({ project }: { project: Project }) {
  const category = project.tech.includes("React Native") ? "Applications" : "Web development";
  return (
    <article className="project-card">
      <Link href={`/projects/${project.slug}`} aria-label={`${project.title} 프로젝트 보기`}>
        <div className="project-card-image"><Image src={project.image.src} alt={project.image.alt} width={600} height={440} sizes="(max-width: 579px) 90vw, (max-width: 899px) 45vw, 280px" /><span className="project-open" aria-hidden="true">↗</span></div>
        <h3>{project.title}</h3>
        <p>{category}</p>
        <span className="project-card-context">{project.company ? `${project.company} · ${project.role.split(" · ")[1] ?? "공동 개발"}` : project.slug === "pawmi" ? "개인 개발 · MVP" : "공모전 · 팀 프로젝트"}</span>
      </Link>
    </article>
  );
}
