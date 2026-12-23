"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { CafeLabsLogo, LogoDefs } from "../ui/cafe-labs-logo";
import { LanguageSwitcher } from "../ui/language-switcher";
import { ThemeToggle } from "../ui/theme-toggle";
import { scrollToContact } from "../../lib/scroll-to-contact";

const links = [
  { key: "navManifesto", id: "manifesto" },
  { key: "navLaboratorio", id: "laboratorio" },
  { key: "navSetores", id: "setores" },
] as const;

export function Header() {
  const t = useTranslations("Header");
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const navRef = useRef<HTMLElement>(null);
  const hamRef = useRef<HTMLButtonElement>(null);

  // Marca no menu a seção que está no meio da tela
  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    document.querySelectorAll("main>section, #contato").forEach((s) => spy.observe(s));
    return () => spy.disconnect();
  }, []);

  // Menu mobile: Esc e toque fora fecham
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      hamRef.current?.focus();
    };
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest("#top")) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    // o painel fica antes do botão no DOM: leva o foco para dentro dele
    navRef.current?.querySelector("a")?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  const contact = (e: React.MouseEvent) => {
    setOpen(false);
    scrollToContact(e);
  };

  return (
    <header id="top" className={open ? "menu" : undefined}>
      <LogoDefs />
      <div className="in">
        <a className="brand" href="#hero" aria-label="Café Labs" onClick={() => setOpen(false)}>
          <CafeLabsLogo />
        </a>
        <nav id="nav" ref={navRef}>
          {links.map(({ key, id }) => (
            <a
              key={id}
              href={`#${id}`}
              className={current === id ? "cur" : undefined}
              aria-current={current === id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {t(key)}
            </a>
          ))}
          <a className="btn f" id="mcta" href="#contato" onClick={contact}>
            {t("cta")}
          </a>
        </nav>
        <div className="tools">
          <LanguageSwitcher />
          <ThemeToggle />
          <a className="btn f" href="#contato" onClick={contact}>
            {t("cta")}
          </a>
          <button
            ref={hamRef}
            type="button"
            className="ico"
            id="ham"
            aria-expanded={open}
            aria-controls="nav"
            aria-label={t("openMenu")}
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
