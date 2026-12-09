const threeSum = (nums: number[]): number[][] => {
  let sorted = nums.sort((a: number, b: number) => a - b);
  let res: number[][] = [];

  for (let i = 0; i < sorted.length; i++) {
    if (i > 0 && sorted[i] === sorted[i - 1]) continue;

    let left = i + 1;
    let right = sorted.length - 1;

    while (left < right) {
      let sum = sorted[left]! + sorted[i]! + sorted[right]!;
      if (sum === 0) {
        res.push([sorted[i]!, sorted[left]!, sorted[right]!]);
        while (left < right && sorted[left] === sorted[left + 1]) left += 1;
        while (left < right && sorted[right] === sorted[right - 1]) right -= 1;
        left += 1;
        right -= 1;
      } else if (sum < 0) {
        left += 1;
      } else {
        right -= 1;
      }
    }
  }
  return res;
};

console.log(threeSum([-1, 0, 1, 2, -1, -4]));
