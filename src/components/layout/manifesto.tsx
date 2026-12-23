import { useTranslations } from "next-intl";

const steps = [
  { figure: "martelo", title: "pilar1Title", desc: "pilar1Desc" },
  { figure: "grafico", title: "pilar2Title", desc: "pilar2Desc" },
  { figure: "lampada", title: "pilar3Title", desc: "pilar3Desc" },
] as const;

export function Manifesto() {
  const t = useTranslations("Manifesto");

  return (
    <section className="sec sheet" id="manifesto">
      <div className="in">
        <div className="head">
          <div>
            <h2>
              <span>{t("headingLine1")}</span>
              <br />
              <span className="ac">{t("headingLine2")}</span>
            </h2>
            <p className="dir mono">{t("directive")}</p>
          </div>
          <div className="txts">
            <p>{t("paragraph1")}</p>
            <p>{t("paragraph2")}</p>
          </div>
        </div>
        <ol className="steps">
          {steps.map((step) => (
            <li key={step.figure} data-hot>
              <div className="st">
                <canvas data-f={step.figure} data-escuro="1" aria-hidden="true" />
              </div>
              <div>
                <h3>{t(step.title)}</h3>
                <p>{t(step.desc)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
