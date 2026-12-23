// O contato fica preso na tela enquanto o líquido sobe: o destino é o fim da página, não o topo da seção.
export function scrollToContact(e: { preventDefault: () => void }) {
  e.preventDefault();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: document.documentElement.scrollHeight, behavior: reduced ? "auto" : "smooth" });
}
