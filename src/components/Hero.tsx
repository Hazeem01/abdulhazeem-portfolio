import { MapPin } from "lucide-react";
import { BookingLink, Kicker, Portrait, TextLink } from "./Shared";

export default function Hero() {
  return (
    <section className="wrap hero" aria-labelledby="headline">
      <div className="hero-copy">
        <Kicker>Software Engineering &amp; AI Automation</Kicker>
        <h1 id="headline">Building intelligent<br /> software and<br /> automation for<br /> <em>ambitious businesses<span>.</span></em></h1>
        <p className="intro">I help businesses turn complex ideas and manual processes into scalable software, intelligent automation and digital products.</p>
        <div className="actions">
          <BookingLink />
          <TextLink href="/work">Explore my work</TextLink>
        </div>
      </div>
      <figure className="hero-portrait">
        <Portrait priority />
        <figcaption><strong>Hazeem Adenekan</strong><span><MapPin size={15} aria-hidden="true" /> London, UK</span></figcaption>
      </figure>
    </section>
  );
}
