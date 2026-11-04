import Link from "next/link";

import { Icon } from "@/components/portfolio/Icon";
import { experiences } from "@/data/experience";

export function Experience() {
  return (
    <section className="experience-section" id="experience">
      <h2 className="page-title">Resume</h2>
      <h3 className="timeline-title"><span className="icon-box"><Icon name="case" /></span>Experience</h3>
      <ol className="timeline">
        {experiences.map((experience) => <li className="timeline-item" key={experience.company}>
          <h4>{experience.role}</h4><p className="timeline-company">{experience.company}</p><p className="timeline-date">{experience.period}</p><p className="experience-description">{experience.description}</p>
          <ul className="responsibilities">{experience.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
          {experience.projects?.length ? <nav className="experience-projects" aria-label={`${experience.company} 프로젝트`}>{experience.projects.map((project) => project.href.startsWith("http") ? <a href={project.href} key={project.href} target="_blank" rel="noreferrer">{project.title}<span aria-hidden="true">↗</span></a> : <Link href={project.href} key={project.href}>{project.title}<span aria-hidden="true">↗</span></Link>)}</nav> : null}
        </li>)}
      </ol>
    </section>
  );
}
