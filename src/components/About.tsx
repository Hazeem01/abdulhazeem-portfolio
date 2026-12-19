import { Download } from "lucide-react";
import { bio, contact } from "@/data/home";
import { Kicker, Portrait, TextLink } from "./Shared";

export default function About({ full = false }: { full?: boolean }) {
  const Heading = full ? "h1" : "h2";
  return (
    <section className={full ? "wrap section about profile" : "wrap section about"} id="about" tabIndex={-1}>
      <Portrait priority={full} photo="about" />
      <div>
        <Kicker>{full ? "About Hazeem" : "Behind the work"}</Kicker>
        <Heading>{bio.heading}</Heading>
        <p className="intro">{bio.intro}</p>
        {full ? <>
          <p className="intro">{bio.experience}</p>
          <div className="actions">
            <TextLink href={contact.linkedin}>LinkedIn</TextLink>
            <a href={contact.resume} download className="text-link">Download CV <Download /></a>
          </div>
        </> : <TextLink href="/about">More about me</TextLink>}
      </div>
    </section>
  );
}
