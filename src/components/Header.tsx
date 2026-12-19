import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { BookingLink, Brand } from "./Shared";
import { navigation } from "@/data/home";
import { useLocation } from "react-router-dom";

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 840px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (event.target instanceof Element && !event.target.closest(".masthead")) setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  return (
    <header className="masthead"
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}>
      <div className="wrap mast-inner">
        <Brand />
        <button type="button" className="nav-toggle" ref={toggle} aria-controls="navigation"
          aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" data-open={open} onClick={() => setOpen(false)}>
          {navigation.map(link => <a key={link.href} href={link.href} data-section={pathname.startsWith(link.href + "/") || (link.href === "/services" && pathname === "/ai-automation")} aria-current={pathname === link.href ? "page" : undefined}>{link.label}</a>)}
          <BookingLink />
        </nav>
      </div>
    </header>
  );
}
