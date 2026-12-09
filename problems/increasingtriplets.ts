function increasingTriplet(nums: number[]): boolean {
  let first = Infinity; // smallest value seen so far
  let second = Infinity; // smallest value that has a smaller value before it

  for (const num of nums) {
    // TODO(human): update first / second, or return true if num completes a triplet
  }

  return false;
};

console.log(increasingTriplet([1, 2, 3, 4, 5, 6])) // true
console.log(increasingTriplet([5, 4, 3, 2, 1])) // false
console.log(increasingTriplet([2, 1, 5, 0, 4, 6])) // true  -> 0/1, 4, 6
console.log(increasingTriplet([20, 100, 10, 12, 5, 13])) // true  -> 10, 12, 13
console.log(increasingTriplet([1, 1, 1, 1])) // false (must be strictly increasing)
