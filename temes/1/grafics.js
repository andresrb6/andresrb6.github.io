/* Gràfics del tema 1: un quadrat per dada. Reben les dades com a paràmetre. */
"use strict";

// Un traç "h" per quadrat: la línia té el gruix del quadrat.
function trac(indexs, cols, pas, mida) {
  let d = "", x = null, y = null;
  for (const i of indexs) {
    const nx = (i % cols) * pas, ny = Math.floor(i / cols) * pas + mida / 2;
    d += (ny === y ? "m" + (nx - x) + " 0" : "M" + nx + " " + ny) + "h" + mida;
    x = nx + mida; y = ny;
  }
  return d;
}
const rang = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);

function svg(cols, total, pas, mida, trams, atributs) {
  const ample = cols * pas - (pas - mida), alt = Math.ceil(total / cols) * pas - (pas - mida);
  return `<svg viewBox="0 0 ${ample} ${alt}" fill="none" stroke-width="${mida}" ${atributs}>` +
    trams.map((t) => `<path class="${t.classe}" d="${trac(t.indexs, cols, pas, mida)}"/>`).join("") + "</svg>";
}

// Trams consecutius: [{ n, classe }]. La xifra és al text del costat.
function quadrats(trams, cols) {
  let a = 0;
  const parts = trams.map((t) => ({ classe: t.classe, indexs: rang(a, a += t.n) }));
  return svg(cols, a, 10, 7, parts, 'aria-hidden="true"');
}

// Clics de persones repartits entre tots els clics. Barreja fixa: surt sempre igual.
function clics(total, reals, descripcio) {
  const ordre = rang(0, total);
  let r = 20261204;
  const atzar = () => {
    r = (r + 0x6D2B79F5) | 0;
    let x = Math.imul(r ^ (r >>> 15), 1 | r);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return (x ^ (x >>> 14)) >>> 0;
  };
  for (let i = total - 1; i > 0; i--) {
    const j = atzar() % (i + 1);
    [ordre[i], ordre[j]] = [ordre[j], ordre[i]];
  }
  const persones = new Set(ordre.slice(0, reals));
  return svg(114, total, 12, 9, [
    { classe: "q-auto", indexs: rang(0, total).filter((i) => !persones.has(i)) },
    { classe: "q-clau", indexs: rang(0, total).filter((i) => persones.has(i)) }
  ], `role="img" aria-label="${descripcio}"`);
}

module.exports = { quadrats, clics };
