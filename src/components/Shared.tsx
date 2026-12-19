import type { ReactNode } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact } from "@/data/home";

export function Brand() {
  return <a href="/" className="brand" aria-label="Hazeem home"><img src="/favicon.svg" width="32" height="32" alt="" />Hazeem</a>;
}

export function BookingLink() {
  return (
    <Button asChild className="action">
      <a href={contact.booking} target="_blank" rel="noopener noreferrer">
        Book a consultation <ArrowUpRight aria-hidden="true" />
      </a>
    </Button>
  );
}

export function Kicker({ children }: { children: ReactNode }) {
  return <p className="kicker">{children}</p>;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} className="text-link">{children}<ArrowRight aria-hidden="true" /></a>;
}

export function PageIntro({ label, title, children }: { label: string; title: ReactNode; children: ReactNode }) {
  return <section className="wrap page-intro"><Kicker>{label}</Kicker><h1>{title}</h1><p className="intro">{children}</p></section>;
}

export function Consultation() {
  return (
    <section className="contact" id="contact" tabIndex={-1}>
      <div className="wrap section">
        <Kicker>Get in touch</Kicker>
        <h2>What could we <em>build together?</em></h2>
        <p>Tell me about a product you want to launch or a task that takes too much of your team’s time.</p>
        <div className="actions"><BookingLink /><TextLink href="/contact">Send a project enquiry</TextLink></div>
      </div>
    </section>
  );
}

export function Portrait({ priority = false, photo = "hero" }: { priority?: boolean; photo?: "hero" | "about" }) {
  const isAbout = photo === "about";
  const base = isAbout ? "about" : "hero";
  const priorityProps = priority ? { fetchpriority: "high" } : {};
  return <img className={`portrait portrait-${base}`} width="1365" height="2048"
    {...priorityProps} loading={priority ? "eager" : "lazy"} decoding="async"
    sizes={isAbout ? "(max-width: 740px) 72vw, 384px" : "(max-width: 740px) calc(100vw - 48px), (max-width: 1280px) 36vw, 460px"}
    src={`/images/portraits/${base}-800.webp`}
    srcSet={`/images/portraits/${base}-480.webp 480w, /images/portraits/${base}-800.webp 800w, /images/portraits/${base}-1200.webp 1200w`}
    alt={isAbout ? "Hazeem Adenekan smiling in a checked shirt against an orange and charcoal backdrop" : "Hazeem Adenekan standing with arms crossed in a checked shirt against an orange and charcoal backdrop"} />;
}
