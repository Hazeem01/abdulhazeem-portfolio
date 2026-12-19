import { Blocks, Cloud, CreditCard, Code2, Workflow } from "lucide-react";
import { approach, questions, services } from "@/data/home";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Kicker, TextLink } from "./Shared";

const skills = [
  { name: "Full-stack engineering", icon: Code2 },
  { name: "AI automation", icon: Workflow },
  { name: "SaaS architecture", icon: Blocks },
  { name: "Payment integrations", icon: CreditCard },
  { name: "Cloud infrastructure", icon: Cloud },
];

export function Experience() {
  return (
    <section className="experience" aria-label="Technical capabilities">
      <ul className="wrap">{skills.map(({ name, icon: Icon }) => (
        <li key={name}><Icon aria-hidden="true" />{name}</li>
      ))}</ul>
    </section>
  );
}

export function Services({ detailed = false }: { detailed?: boolean }) {
  const Heading = detailed ? "h2" : "h3";
  return (
    <section id="services" className="wrap section" tabIndex={-1} aria-label="Services">
      {!detailed && <div className="section-heading"><h2>Services</h2><TextLink href="/services">All services</TextLink></div>}
      {services.map(({ id, title, description, example }, index) =>
        <article className="service" id={detailed ? id : undefined} key={title}>
          <div><span className="number">0{index + 1}</span><Heading>{title}</Heading></div>
          <div>
            <p>{description}</p>
            {detailed && <p className="example"><b>Example</b>{example}</p>}
            {index === 0
              ? <TextLink href="/ai-automation">Explore AI automation</TextLink>
              : detailed && <TextLink href={"/contact?service=" + id}>Discuss this service</TextLink>}
          </div>
        </article>)}
    </section>
  );
}

export function Process() {
  return (
    <section className="tint">
      <div className="wrap section">
        <Kicker>My approach</Kicker><h2>From first conversation <em>to launch</em></h2>
        <ol className="steps">
          {approach.map(([title, body], index) => (
            <li key={title}><span className="number">0{index + 1}</span><h3>{title}</h3><p>{body}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section className="wrap section split border-t">
      <div><Kicker>FAQ</Kicker><h2>Common questions</h2></div>
      <Accordion type="single" collapsible>
        {questions.map(([question, answer]) => (
          <AccordionItem value={question} key={question}>
            <AccordionTrigger className="py-6 text-left text-lg gap-4">{question}</AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed text-muted-foreground">{answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
