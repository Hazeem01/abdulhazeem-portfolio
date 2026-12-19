import Hero from "@/components/Hero";
import { Experience, Services, Process } from "@/components/Consultancy";
import Projects from "@/components/Projects";
import About from "@/components/About";
import { Kicker, TextLink } from "@/components/Shared";

export default function Index() {
  return (
    <>
      <Hero />
      <Experience />
      <section className="wrap section split introduction">
        <Kicker>What I do</Kicker>
        <div>
          <h2>From a business problem to <em>working software.</em></h2>
          <p className="intro">I start with the people doing the work. Where does an order stall? Why does someone enter the same details twice? Sometimes the answer is a connection between two tools. Sometimes it’s a new product. I help you decide, then design and build it.</p>
          <TextLink href="/about">How I work</TextLink>
        </div>
      </section>
      <Services />
      <Projects />
      <Process />
      <About />
    </>
  );
}
