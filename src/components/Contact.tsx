import { useEffect, useState, type FormEvent } from "react";

import { ArrowRight } from "lucide-react";
import { contact, services } from "@/data/home";
import { EMAILJS_CONFIG } from "@/config/emailjs";
import { trackFormSubmission } from "@/config/analytics";
import { BookingLink, Kicker } from "./Shared";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

function EnquiryForm() {
  const [selectedService, setSelectedService] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("service");
    setSelectedService(services.find(service => service.id === requested)?.title ?? "");
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const { SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY } = EMAILJS_CONFIG;
    setState("sending");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      const company = String(fields.get("company") || "").trim();
      const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        user_name: fields.get("name"), user_email: fields.get("email"),
        subject: fields.get("subject"), company, project_type: fields.get("subject"),
        message: [company && "Company: " + company, fields.get("message")].filter(Boolean).join("\n\n"),
        timestamp: new Date().toLocaleString(),
      }, PUBLIC_KEY);
      if (response.status !== 200) throw new Error("Message not accepted");
    } catch {
      setState("failed");
      return;
    }
    form.reset();
    setState("sent");
    trackFormSubmission("contact_form");
  }

  return (
    <form onSubmit={submit} onChange={() => state !== "sending" && setState("idle")} aria-label="Project enquiry">
      <fieldset className="grid gap-5" disabled={state === "sending"}>
        <legend className="text-2xl font-semibold tracking-tight mb-6">Send a project enquiry</legend>
        <div className="contact-pair"><div><Label htmlFor="name">Your name</Label><Input id="name" name="name" autoComplete="name" required pattern=".*\S.*" /></div>
        <div><Label htmlFor="email">Email address</Label><Input id="email" name="email" type="email" autoComplete="email" required /></div></div>
        <div><Label htmlFor="company">Company (optional)</Label><Input id="company" name="company" autoComplete="organization" /></div>
        <div><Label htmlFor="subject">Project type</Label>
          <select required name="subject" id="subject" value={selectedService} onChange={event => setSelectedService(event.target.value)}>
            <option disabled value="">Select your project type</option>
            {services.map(item => <option key={item.title}>{item.title}</option>)}
            <option>Other / still exploring</option>
          </select>
        </div>
        <div><Label htmlFor="message">Project description</Label><Textarea id="message" name="message" rows={5} placeholder="What’s happening today, and what would you like to change?" required
          onInput={event => event.currentTarget.setCustomValidity(event.currentTarget.value.trim() ? "" : "Please describe your project.")} /></div>
        <Button className="action justify-self-start" type="submit">{state === "sending" ? "Sending…" : "Send enquiry"} <ArrowRight /></Button>
      </fieldset>
      <div role="status" className="empty:hidden mt-5">
        {state === "sent" && "Thanks, your message was sent. I’ll be in touch."}
        {state === "failed" && <>Your message couldn’t be sent. Please try again or <a className="underline" href={"mailto:" + contact.email}>email me directly</a>.</>}
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <section className="contact contact-page" id="contact" tabIndex={-1}>
      <div className="wrap section split">
        <div>
          <Kicker>Contact</Kicker>
          <h1>Let’s talk about <em>your project.</em></h1>
          <p>Send a short description of what you’re working on. If a conversation would be easier, choose a time in my calendar.</p>
          <BookingLink />
          <address><span>London, UK · Working worldwide</span>
            <a href={"mailto:" + contact.email}>{contact.email}</a>
            <a href={"tel:" + contact.phone}>+44 7340 515936</a>
          </address>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
