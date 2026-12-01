// J-B07 Cart Total: line totals, total quantity, grand total
const cart = [
  { name: 'Keyboard', price: 49.99, qty: 2 },
  { name: 'Mouse', price: 19.5, qty: 1 },
  { name: 'Broken', price: -3, qty: 1 },   // invalid -> ignored
  { name: 'Cable', price: 5, qty: 0 },     // zero qty -> ignored
];

function calculateCart(items) {
  const lines = (Array.isArray(items) ? items : [])
    .filter(i => Number.isFinite(i.price) && i.price >= 0 && Number.isInteger(i.qty) && i.qty > 0)
    .map(i => ({ ...i, lineTotal: Math.round(i.price * i.qty * 100) / 100 }));
  return {
    lines,
    totalQty: lines.reduce((s, l) => s + l.qty, 0),
    total: Math.round(lines.reduce((s, l) => s + l.lineTotal, 0) * 100) / 100,
  };
}

console.log(calculateCart(cart));
console.log(calculateCart([]));
