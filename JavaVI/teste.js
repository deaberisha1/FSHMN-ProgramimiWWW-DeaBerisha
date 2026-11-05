import { llogarit } from "./logjika.js";

const gabim = { ok: false };

export const rastet = [
  { grupi: "Normal", hyrja: [3, 2, 20], pritet: { ok: true, total: 6, mbetja: 14, brenda: true } },
  { grupi: "Normal", hyrja: [2.5, 4, 20], pritet: { ok: true, total: 10, mbetja: 10, brenda: true } },

  { grupi: "Kufi", hyrja: [4, 5, 20], pritet: { ok: true, total: 20, mbetja: 0, brenda: true } },
  { grupi: "Kufi", hyrja: [0.1, 3, 0.3], pritet: { ok: true, total: 0.3, mbetja: 0, brenda: true } },
  { grupi: "Kufi", hyrja: [19.99, 1, 20], pritet: { ok: true, total: 19.99, mbetja: 0.01, brenda: true } },
  { grupi: "Kufi", hyrja: [0, 1, 0], pritet: { ok: true, total: 0, mbetja: 0, brenda: true } },
  { grupi: "Kufi", hyrja: [2, 1, 20], pritet: { ok: true, total: 2, mbetja: 18, brenda: true } },
  { grupi: "Kufi", hyrja: [2, 5, 20], pritet: { ok: true, total: 10, mbetja: 10, brenda: true } },
  { grupi: "Kufi", hyrja: [4, 0, 20], pritet: gabim },
  { grupi: "Kufi", hyrja: [4, 6, 20], pritet: gabim },

  { grupi: "Tejkalim", hyrja: [4.5, 5, 20], pritet: { ok: true, total: 22.5, mbetja: -2.5, brenda: false } },
  { grupi: "Tejkalim", hyrja: [20.01, 1, 20], pritet: { ok: true, total: 20.01, mbetja: -0.01, brenda: false } },
  { grupi: "Tejkalim", hyrja: [5, 5, 0], pritet: { ok: true, total: 25, mbetja: -25, brenda: false } },

  { grupi: "Negative", hyrja: [-1, 2, 20], pritet: gabim },
  { grupi: "Negative", hyrja: [4, -1, 20], pritet: gabim },
  { grupi: "Negative", hyrja: [4, 2, -5], pritet: gabim },

  { grupi: "NaN", hyrja: [4, NaN, 20], pritet: gabim },
  { grupi: "NaN", hyrja: [NaN, 2, 20], pritet: gabim },
  { grupi: "NaN", hyrja: [4, 2, NaN], pritet: gabim },

  { grupi: "Tjeter i pavlefshem", hyrja: [Infinity, 1, 20], pritet: gabim },
  { grupi: "Tjeter i pavlefshem", hyrja: [4, 2.5, 20], pritet: gabim },
  { grupi: "Tjeter i pavlefshem", hyrja: ["4", 2, 20], pritet: gabim },
  { grupi: "Tjeter i pavlefshem", hyrja: [4, "2", 20], pritet: gabim },
  { grupi: "Tjeter i pavlefshem", hyrja: [null, 2, 20], pritet: gabim },
  { grupi: "Tjeter i pavlefshem", hyrja: [undefined, 2, 20], pritet: gabim },
];

function kaFushat(objekti, fushat) {
  return Object.keys(objekti).sort().join(",") === [...fushat].sort().join(",");
}

function perputhet(marre, pritet) {
  if (pritet.ok === false) {
    return kaFushat(marre, ["ok", "error"]) && marre.ok === false && typeof marre.error === "string" && marre.error.length > 0;
  }
  return (
    kaFushat(marre, ["ok", "total", "mbetja", "brenda"]) &&
    marre.ok === true &&
    marre.total === pritet.total &&
    marre.mbetja === pritet.mbetja &&
    marre.brenda === pritet.brenda
  );
}

export function shkruajVleren(vlera) {
  return typeof vlera === "string" ? JSON.stringify(vlera) : String(vlera);
}

export function shkruajRezultatin(rezultati) {
  if (!rezultati.ok) return `{ok:false, error:"${rezultati.error}"}`;
  return `{ok:true, total:${rezultati.total}, mbetja:${rezultati.mbetja}, brenda:${rezultati.brenda}}`;
}

export const rezultatet = rastet.map((rasti) => {
  const marre = llogarit(...rasti.hyrja);
  return { ...rasti, marre, kalon: perputhet(marre, rasti.pritet) };
});

for (const r of rezultatet) {
  console.log(`${r.kalon ? "KALON  " : "DESHTON"} | ${r.grupi} | llogarit(${r.hyrja.map(shkruajVleren).join(", ")}) -> ${shkruajRezultatin(r.marre)}`);
}
console.log(`${rezultatet.filter((r) => r.kalon).length}/${rezultatet.length} teste kalojne`);
