// J-B05 Array Statistics: min, max, sum, average without hardcoding
function getStats(values) {
  const nums = Array.isArray(values) ? values.filter(v => typeof v === 'number' && !Number.isNaN(v)) : [];
  if (nums.length === 0) return { count: 0, min: null, max: null, sum: 0, average: null };

  let min = nums[0], max = nums[0], sum = 0;
  for (const n of nums) {
    if (n < min) min = n;
    if (n > max) max = n;
    sum += n;
  }
  return { count: nums.length, min, max, sum, average: sum / nums.length };
}

console.log(getStats([4, 8, 15, 16, 23, 42]));
console.log(getStats([-5, 0, 5]));
console.log(getStats([7]));
console.log(getStats([]));
console.log(getStats([1, 'x', NaN, 3]));
