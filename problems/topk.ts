function topKFrequent(nums: number[], k: number): number[] {
  const map = new Map<number, number>();

  for (const num of nums) {
    map.set(num, (map.get(num) ?? 0) + 1);
  }

  let bucket: number[][] = [];

  for (const [num, count] of map) {
    (bucket[count] ??= []).push(num);
  }
  let ans = [];
  for (let i = bucket.length - 1; i > 0 && ans.length < k; i--) {
    for (const num of bucket[i] ?? []) {
      if (ans.length >= k) break;
      ans.push(num);
    }
  }
  return ans;
}

console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2)); // [1, 2]
console.log(topKFrequent([1, 1, 2, 3], 2)); // [1, 2]
console.log(topKFrequent([1, 1, 2, 3], 0)); // []
console.log(topKFrequent([], 2)); // []
console.log(topKFrequent([1, 2, 3], 5)); // [1, 2, 3] (k > unique count)
console.log(topKFrequent([5, 5, 5], 1)); // [5]
console.log(topKFrequent([1], 1)); // [1]
console.log(topKFrequent([-1, -1, 2], 2)); // [-1, 2]
