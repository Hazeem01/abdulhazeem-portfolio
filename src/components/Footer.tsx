import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Brand } from "./Shared";
import { contact, navigation } from "@/data/home";

export default function Footer() {
  return (
    <footer className="wrap">
      <div className="signature">
        <Brand />
        <a href={"mailto:" + contact.email}>{contact.email}</a>
      </div>
      <nav aria-label="Footer">
        {navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        <a href="/ai-automation">AI automation</a>
      </nav>
      <div className="social">
        <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
        <a href={contact.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
        <a href={contact.resume} download>Download CV <ArrowUpRight /></a>
      </div>
      <div className="closing">
        <small>© {new Date().getFullYear()} Abdulhazeem Adenekan</small>
        <a href="#home">Back to top <ArrowUp size={15} /></a>
      </div>
    </footer>
  );
}
