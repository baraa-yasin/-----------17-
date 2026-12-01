// J-B01 Calculator: four operations in reusable functions + input validation
function assertNumber(v) {
  if (typeof v !== 'number' || Number.isNaN(v) || !Number.isFinite(v)) {
    throw new Error(`Invalid number: ${v}`);
  }
}
const add = (a, b) => { assertNumber(a); assertNumber(b); return a + b; };
const subtract = (a, b) => { assertNumber(a); assertNumber(b); return a - b; };
const multiply = (a, b) => { assertNumber(a); assertNumber(b); return a * b; };
const divide = (a, b) => {
  assertNumber(a); assertNumber(b);
  if (b === 0) throw new Error('Cannot divide by zero');
  return a / b;
};

function calculate(op, a, b) {
  switch (op) {
    case '+': return add(a, b);
    case '-': return subtract(a, b);
    case '*': return multiply(a, b);
    case '/': return divide(a, b);
    default: throw new Error(`Unknown operator: ${op}`);
  }
}

// --- checks ---
const tests = [['+', 2, 3], ['-', 2, 3], ['*', 4, 5], ['/', 10, 4], ['/', 1, 0], ['%', 1, 2], ['+', 'a', 1], ['+', NaN, 1]];
for (const [op, a, b] of tests) {
  try { console.log(`${a} ${op} ${b} =`, calculate(op, a, b)); }
  catch (e) { console.log(`${a} ${op} ${b} -> Error:`, e.message); }
}
