function productExceptSelf(nums: number[]): number[] {
  const n = nums.length;
  const ans = new Array<number>(n).fill(1);

  let prefixProduct = 1;
  for (let i = 0; i < n; i++) {
    ans[i] = prefixProduct;
    prefixProduct *= nums[i]!;
  }

  let suffixProduct = 1;
  for (let j = n - 1; j >= 0; j--) {
    ans[j] = ans[j]! * suffixProduct;
    suffixProduct *= nums[j]!;
  }

  return ans;
}

console.log(productExceptSelf([1,2,3,4]));
// ans = [1,1,1,1]
// ans = [1,1,2,6]
// prefix_sum = 1 * 1
// /prefix_sum = 1 * 2
// preix_sum = 6,24
// ans = [24,12,8,6]
// postfix_sum = 24