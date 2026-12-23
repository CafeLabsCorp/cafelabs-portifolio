import { useTranslations } from "next-intl";

// Produtos do laboratório. A figura em quadradinhos de cada um vem de src/lib/figures.js (chave `figure`).
// Os três primeiros ficam em cima; os demais, em duas colunas na linha de baixo.
const products = [
  { figure: "domo", title: "Domo", link: "https://domo.cafelabs.net", desc: "domoDescription", status: "domoStatus", soon: false, fit: {} },
  { figure: "dindin", title: "Dindin", link: "https://dindin.cafelabs.net", desc: "dindinDescription", status: "dindinStatus", soon: false, fit: { "data-alt": ".84" } },
  { figure: "forge", title: "Forge Skill Library", link: "https://forge.cafelabs.net", desc: "forgeDescription", status: "forgeStatus", soon: true, fit: { "data-alt": ".84" } },
  { figure: "mind", title: "Mind", link: "https://mind.cafelabs.net", desc: "mindDescription", status: "mindStatus", soon: false, fit: { "data-cabe": ".84" } },
  { figure: "micare", title: "Micare", link: "https://micare.cafelabs.net", desc: "micareDescription", status: "micareStatus", soon: true, fit: { "data-cabe": ".88" } },
] as const;

export function BentoGrid() {
  const t = useTranslations("BentoGrid");

  return (
    <section className="sec sheet" id="laboratorio">
      <div className="in">
        <div className="head">
          <h2>{t("heading")}</h2>
          <p className="lead">{t("description")}</p>
        </div>
        <div className="lab">
          {products.map((product) => (
            <a key={product.figure} className="prod" data-hot href={product.link} target="_blank" rel="noopener noreferrer">
              <div className="st">
                <canvas data-f={product.figure} {...product.fit} aria-hidden="true" />
              </div>
              <div>
                <h3>
                  {product.title}
                  <i aria-hidden="true">↗</i>
                </h3>
                <p>{t(product.desc)}</p>
                <span className={product.soon ? "tag soon mono" : "tag mono"}>
                  <i className="dot" />
                  <span>{t(product.status)}</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
