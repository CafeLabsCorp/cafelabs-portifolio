"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { CafeLabsLogo } from "../ui/cafe-labs-logo";
import { GmailIcon } from "../ui/gmail-icon";
import { mountLiquid } from "../../lib/liquid";

const email = "contato@cafelabs.net";
const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;

export function Footer() {
  const t = useTranslations("Footer");
  const [copy, setCopy] = useState<"idle" | "done" | "failed">("idle");
  const sec = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const liquid = useRef<HTMLCanvasElement>(null);
  const loose = useRef<HTMLCanvasElement>(null);
  const copyButton = useRef<HTMLButtonElement>(null);
  const footer = useRef<HTMLElement>(null);
  const mail = useRef<HTMLAnchorElement>(null);
  const timer = useRef<number>(undefined);

  useEffect(() => {
    // Gmail no computador, mailto no celular
    if (mail.current && /android|ipad|iphone|ipod|windows phone/i.test(navigator.userAgent)) {
      mail.current.href = `mailto:${email}`;
    }
    const unmount = mountLiquid({
      sec: sec.current!,
      cv: liquid.current!,
      air: loose.current!,
      copy: copyButton.current!,
      pin: pin.current!,
      footer: footer.current!,
    });
    return () => {
      unmount();
      window.clearTimeout(timer.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopy("done");
      timer.current = window.setTimeout(() => setCopy("idle"), 2000);
    } catch {
      setCopy("failed");
    }
  };

  return (
    <>
      <div className="sheet" id="contato" ref={sec}>
        <div className="pin" ref={pin}>
          <canvas id="liq" ref={liquid} aria-hidden="true" />
          <section className="talk" aria-labelledby="contato-titulo">
            <h2 id="contato-titulo">{t("heading")}</h2>
            <p>{t("description")}</p>
            <a className="btn f" ref={mail} href={gmail} target="_blank" rel="noopener noreferrer">
              <GmailIcon />
              <span>{t("ctaPrimary")}</span>
            </a>
            <button type="button" className="copy" ref={copyButton} onClick={handleCopy} aria-live="polite">
              {copy === "done" ? t("emailCopied") : copy === "failed" ? email : t("copyEmail")}
            </button>
          </section>
          <footer ref={footer}>
            <div className="in">
              <span className="brand" role="img" aria-label="Café Labs">
                <CafeLabsLogo />
              </span>
              <span>
                <a href="https://cafelabs.net">cafelabs.net</a>
                <a href="https://cafelabs.net.br">cafelabs.net.br</a>
              </span>
              <span>
                © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {t("developedBy")}
              </span>
            </div>
          </footer>
        </div>
      </div>
      <canvas id="soltas" ref={loose} aria-hidden="true" />
    </>
  );
}
