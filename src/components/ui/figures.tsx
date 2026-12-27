"use client";

import { useEffect } from "react";
import { log, report } from "../../lib/debug";

// Liga as figuras 3D nos <canvas data-f> da página. O three.js só é baixado aqui, depois do texto.
export function Figures() {
  useEffect(() => {
    let unmount: (() => void) | undefined;
    let gone = false;
    log("carregando as figuras");
    import("../../lib/figures")
      .then(({ mountFigures }) => {
        if (!gone) unmount = mountFigures();
      })
      .catch((e) => {
        report("carregamento", e);
        document.body.classList.add("sem3d");
      });
    return () => {
      gone = true;
      unmount?.();
    };
  }, []);

  return null;
}
