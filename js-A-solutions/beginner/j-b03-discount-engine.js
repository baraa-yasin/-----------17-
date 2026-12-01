// J-B03 Discount Engine: rate 0-100, optional max discount cap, invalid input handling
function calculateDiscount(price, ratePercent, maxDiscount = Infinity) {
  const valid = (n) => typeof n === 'number' && Number.isFinite(n);
  if (!valid(price) || !valid(ratePercent) || price < 0) {
    return { ok: false, error: 'Price must be >= 0 and rate must be a number' };
  }
  if (ratePercent < 0 || ratePercent > 100) {
    return { ok: false, error: 'Rate must be between 0 and 100' };
  }
  let discount = price * ratePercent / 100;
  const capped = discount > maxDiscount;
  if (capped) discount = maxDiscount;
  const finalPrice = Math.round((price - discount) * 100) / 100;
  return { ok: true, discount: Math.round(discount * 100) / 100, finalPrice, capped };
}

// --- checks ---
console.log(calculateDiscount(250, 10));
console.log(calculateDiscount(1000, 50, 100)); // capped
console.log(calculateDiscount(100, 0));
console.log(calculateDiscount(0, 20));
console.log(calculateDiscount(-5, 10));
console.log(calculateDiscount(100, 120));
console.log(calculateDiscount('100', 10));
