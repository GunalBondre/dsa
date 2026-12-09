const productExceptSelf = (arr: number[]): number[] => {
  let ans = new Array(arr.length).fill(1);
  console.log(ans);

  let prefix_sum = 1;
  for (let i = 0; i < arr.length; i++) {
    ans[i] = prefix_sum;
    prefix_sum *= arr[i]!;
  }

  let postfix_sum = 1;
  for (let i = arr.length - 1; i >= 0; i--) {
    ans[i] *= postfix_sum;
    postfix_sum *= arr[i]!;
  }

  console.log(ans);
  return ans;
};

console.log(productExceptSelf([1, 2, 3, 4]));

// [1,2,3,4] suffix = 1
/**
 * suffix * arr[i] =>
 * 1] [1,1,2,6]
 *
 */
