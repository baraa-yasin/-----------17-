// J-B08 Search by Name: case-insensitive search in array of records
const people = [
  { id: 1, name: 'Ahmad Khalil' },
  { id: 2, name: 'Sara Ali' },
  { id: 3, name: 'ahmad Nasser' },
];

function searchByName(records, query) {
  const q = String(query ?? '').trim().toLowerCase();
  if (!q) return [...records];                 // empty query -> everything
  return records.filter(r => r.name.toLowerCase().includes(q));
}

console.log(searchByName(people, 'AHMAD'));
console.log(searchByName(people, '  sara '));
console.log(searchByName(people, 'zzz'));
console.log(searchByName(people, ''));
