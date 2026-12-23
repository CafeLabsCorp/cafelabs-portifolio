import { useTranslations } from "next-intl";

export function Setores() {
  const t = useTranslations("Setores");

  return (
    <section className="sec sheet" id="setores">
      <div className="in">
        <div className="head">
          <h2>{t("heading")}</h2>
          <p className="lead">{t("description")}</p>
        </div>
        <div className="infra">
          <div className="dev" data-hot>
            <div className="st">
              <canvas data-f="dev" data-cabe=".62" aria-hidden="true" />
            </div>
            <h3>{t("devTitle")}</h3>
            <p className="foc mono">{t("devFocus")}</p>
            <ul>
              <li>{t("devActivity1")}</li>
              <li>{t("devActivity2")}</li>
              <li>{t("devActivity3")}</li>
            </ul>
          </div>
          {/* Por baixo do blur só há easter egg, nunca o setor real; fica fora do leitor de tela. */}
          <div className="locks">
            {([1, 2, 3] as const).map((n) => (
              <div className="lock" key={n}>
                <div aria-hidden="true">
                  <h3>{t(`locked${n}Title`)}</h3>
                  <p className="foc mono">{`// ${t(`locked${n}Focus`)}`}</p>
                  <ul>
                    <li>{t(`locked${n}Activity1`)}</li>
                    <li>{t(`locked${n}Activity2`)}</li>
                    <li>{t(`locked${n}Activity3`)}</li>
                  </ul>
                </div>
                <span className="chip mono">
                  <span className="ac" aria-hidden="true">[ </span>
                  {t("inTest")}{" "}
                  <span aria-hidden="true">
                    <u>.</u>
                    <u>.</u>
                    <u>.</u>
                    <span className="ac"> ]</span>
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
