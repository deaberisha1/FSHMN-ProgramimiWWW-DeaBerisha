function eshteNumerIFundem(vlera) {
  return typeof vlera === "number" && Number.isFinite(vlera);
}

export function llogarit(cmimi, persona, buxheti) {
  if (!eshteNumerIFundem(cmimi) || cmimi < 0) {
    return { ok: false, error: "cmimi duhet te jete numer i fundem dhe >= 0" };
  }
  if (!Number.isInteger(persona) || persona < 1 || persona > 5) {
    return { ok: false, error: "persona duhet te jete numer i plote nga 1 deri ne 5" };
  }
  if (!eshteNumerIFundem(buxheti) || buxheti < 0) {
    return { ok: false, error: "buxheti duhet te jete numer i fundem dhe >= 0" };
  }

  const cmimiCent = Math.round(cmimi * 100);
  const buxhetiCent = Math.round(buxheti * 100);
  const totalCent = cmimiCent * persona;

  if (!Number.isSafeInteger(totalCent) || !Number.isSafeInteger(buxhetiCent)) {
    return { ok: false, error: "vlerat jane shume te medha per llogaritje te sakte" };
  }

  return {
    ok: true,
    total: totalCent / 100,
    mbetja: (buxhetiCent - totalCent) / 100,
    brenda: totalCent <= buxhetiCent,
  };
}
