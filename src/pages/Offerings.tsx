import WorkflowExamples from "@/components/WorkflowExamples";
import { FAQ, Process, Services } from "@/components/Consultancy";
import { BookingLink, Kicker, PageIntro, TextLink } from "@/components/Shared";
import About from "@/components/About";
import Projects from "@/components/Projects";

export function ServicesPage() {
  return <>
    <PageIntro label="Services" title={<>Software that fits <em>your operations.</em></>}>
      Choose the problem closest to yours. Each service includes an example of what we could build and a way to discuss your project.
    </PageIntro>
    <Services detailed />
    <Process />
    <FAQ />
  </>;
}

export function WorkPage() {
  return <>
    <PageIntro label="Work" title={<>Engineering <em>in practice.</em></>}>
      These case studies cover payment systems, logistics, professional services and workforce software. Each entry describes the product, engineering decisions and pilot context.
    </PageIntro>
    <Projects overview />
  </>;
}

export function AboutPage() {
  return <>
    <About full />
    <section className="tint"><div className="wrap section split">
      <div><Kicker>Engineering practice</Kicker><h2>Why I start with a real task</h2></div>
      <div className="prose-block">
        <p>Ask someone to show you the last order they handled and you learn things a requirements list can miss. Where did they pause? Which detail did they have to look up elsewhere? What happens when the order changes?</p>
        <p>On Parcsal, a booking touched several parts of the product. A sender needed to find a route, a carrier needed to manage capacity, and both needed to understand the booking status. My contribution connected interface work with the APIs, data and payments behind it.</p>
        <p>I also work on the less visible parts of a product, including cloud infrastructure, background jobs and third-party integrations. For AI automation, I design a way for staff to review uncertain results before they affect a customer.</p>
        <TextLink href="/work/parcsal">Read the Parcsal case study</TextLink>
      </div>
    </div></section>
    <Process />
    <FAQ />
  </>;
}

export function AutomationPage() {
  return <>
    <PageIntro label="AI automation services" title={<>Spend less time <em>moving information.</em></>}>
      I help businesses automate repetitive tasks across email, documents and internal tools. We start with one process your team can explain, test and improve.
    </PageIntro>
    <section className="tint"><div className="wrap section split">
      <div><Kicker>Where to start</Kicker><h2>Look for the handovers</h2></div>
      <div className="prose-block">
        <p>Do staff copy requests into several tools? Does an order wait for someone to check an attachment? Are customers chasing updates that already exist in another system?</p>
        <p>I map those handovers and separate predictable rules from tasks that require interpretation. An API can move an order. AI can help interpret an email. Your team decides what requires approval.</p>
        <BookingLink />
      </div>
    </div></section>
    <WorkflowExamples />
    <section className="dark"><div className="wrap section split">
      <div><Kicker>Implementation</Kicker><h2>Test before you hand over a task</h2></div>
      <div className="prose-block">
        <p>We agree what a correct result looks like, collect representative examples and run a small pilot alongside the manual process. We check accuracy, exceptions and time spent reviewing before expanding it.</p>
        <p>I build the connections with APIs, webhooks and background jobs. For AI-powered applications, I can add document extraction, text classification and drafting, with structured validation and a review screen.</p>
        <p>Before launch, we agree who reviews exceptions, what gets recorded and how someone can retry a failed step without repeating work.</p>
        <TextLink href="/services">See all engineering services</TextLink>
      </div>
    </div></section>
    <FAQ />
  </>;
}
