import { useTranslations } from "next-intl";

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section className="sec" id="hero">
      <div className="in">
        <div>
          <span className="badge mono">
            <i className="dot" />
            <span>{t("badge")}</span>
          </span>
          <h1>
            {t("titleLine1").split(" ").map((word) => (
              <span key={word}>{word} </span>
            ))}
            <span className="ac">{t("titleLine2")}</span>
          </h1>
          <p>{t.rich("subtitle", { strong: (chunks) => <strong>{chunks}</strong> })}</p>
          <div className="acts">
            <a className="btn o" href="#laboratorio">{t("ctaPrimary")}</a>
            <a className="btn l" href="#manifesto">{t("ctaSecondary")}</a>
          </div>
        </div>
        <div className="st" data-hot>
          <canvas data-f="jarra" data-cai="1" data-alt=".84" data-vira="-.2" aria-hidden="true" />
        </div>
      </div>
      <a className="cue mono" href="#manifesto">
        <span>{t("scrollHint")}</span>
        <b aria-hidden="true">↓</b>
      </a>
    </section>
  );
}
