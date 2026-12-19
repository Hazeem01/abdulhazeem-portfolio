import { ArrowUpRight } from "lucide-react";
import { studies, type Study } from "@/data/work";
import { Kicker, TextLink } from "./Shared";
import ProjectVisual from "./ProjectVisual";
import "@/work.css";

function ProjectCard({ item, overview }: { item: Study; overview: boolean }) {
  const Title = overview ? "h2" : "h3";
  return (
    <article>
      <a href={"/work/" + item.id} aria-label={"View " + item.name + " case study"}>
        <ProjectVisual item={item} />
        <p className="project-sector">{item.sector}</p>
        <Title>{item.name}<ArrowUpRight aria-hidden="true" /></Title>
        <p className="summary">{item.summary}</p>
      </a>
    </article>
  );
}

export default function Projects({ overview = false }: { overview?: boolean }) {
  return (
    <section id="projects" tabIndex={-1} className="wrap section" aria-label="Professional projects">
      {!overview && <>
        <div className="section-heading">
          <div><Kicker>Portfolio</Kicker><h2>Selected <em>work</em></h2></div>
          <TextLink href="/work">All projects</TextLink>
        </div>
        <p className="intro">These four case studies cover payment systems, logistics, professional services and workforce software. Open an entry for its product context, engineering choices and pilot notes.</p>
      </>}
      <div className="work-grid">
        {studies.map(item => <ProjectCard key={item.id} item={item} overview={overview} />)}
      </div>
    </section>
  );
}
