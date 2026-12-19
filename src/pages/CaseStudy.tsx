import { PendPayGallery } from "@/components/PendPayGallery";
import { BunitasGallery } from "@/components/BunitasGallery";
import { useEffect } from "react";
import { trackProjectView } from "@/config/analytics";
import { Kicker, TextLink } from "@/components/Shared";
import ProjectVisual from "@/components/ProjectVisual";
import { studies, type Study } from "@/data/work";
import Parcsal from "./Parcsal";
import { StudySection } from "@/components/StudySection";

export default function CaseStudy({ item }: { item: Study }) {
  const next = studies[(studies.findIndex(study => study.id === item.id) + 1) % studies.length];
  useEffect(() => { trackProjectView(item.name); }, [item.name]);
  return (
    <article className="wrap study">
      <header className="page-intro">
        <Kicker>Case study · {item.sector}</Kicker>
        <h1>{item.name}<span>.</span></h1>
        <p className="intro">{item.summary}</p>
        <dl className="facts">
          <div><dt>Engagement</dt><dd>Professional engagement</dd></div>
          <div><dt>Contribution</dt><dd>Planning and engineering</dd></div>
          <div><dt>Status</dt><dd>Deployed and piloted</dd></div>
        </dl>
      </header>
      {item.id === "pendpay" ? <PendPayGallery /> : <ProjectVisual item={item} priority />}
      {item.id === "bunitas" && <BunitasGallery />}
      <StudySection title="My contribution"><p>{item.role}</p></StudySection>
      {item.id === "parcsal" ? <Parcsal /> : <>
        {item.detail.map(([title, body]) => <StudySection key={title} title={title}><p>{body}</p></StudySection>)}
        <StudySection title="Technology"><p>{item.tools}</p></StudySection>
      </>}
      <nav className="study-nav" aria-label="Case studies">
        <TextLink href="/work">All projects</TextLink>
        <TextLink href="/services">{item.related}</TextLink>
        <TextLink href={"/work/" + next.id}>Next · {next.name}</TextLink>
      </nav>
    </article>
  );
}
