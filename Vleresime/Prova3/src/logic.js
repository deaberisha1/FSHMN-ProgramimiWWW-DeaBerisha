export function isValid(raw) {
  if (String(raw).trim() === "") return false;
  const n = Number(raw);
  return Number.isInteger(n) && n >= 1 && n <= 10;
}

export function finalPrice(item, quantity) {
  const subtotal = item.amount * quantity;
  if (subtotal >= 50) {
    return subtotal * 0.9;
  }
  return subtotal;
}
