// J-B04 Salary Summary: totals + status from employee objects
const employees = [
  { name: 'Lina', salary: 3200, bonus: 200 },
  { name: 'Omar', salary: 1800, bonus: 0 },
  { name: 'Sara', salary: 4500, bonus: 500 },
];

function summarizeSalaries(list, highThreshold = 3000) {
  if (!Array.isArray(list) || list.length === 0) {
    return { total: 0, average: 0, highest: null, employees: [] };
  }
  const rows = list.map(({ name, salary = 0, bonus = 0 }) => {
    const net = salary + bonus;
    return { name, net, status: net >= highThreshold ? 'High' : 'Standard' };
  });
  const total = rows.reduce((sum, r) => sum + r.net, 0);
  const highest = rows.reduce((max, r) => (r.net > max.net ? r : max));
  return { total, average: total / rows.length, highest: highest.name, employees: rows };
}

console.log(summarizeSalaries(employees));
console.log(summarizeSalaries([]));
