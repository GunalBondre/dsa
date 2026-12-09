function maxOperations(nums: number[], k: number): number {
    let hash = {} as Record<number, number>
    let ops = 0
    for (let i = 0; i < nums.length; i++) {
        let n = nums[i]!
        if (hash[k - n]! > 0) {
            hash[k - n]! -= 1
            ops += 1
        } else {
            hash[n] = (hash[n] ?? 0!) + 1
        }
    }
    return ops
};

console.log(maxOperations([3, 1, 3, 4, 3], 6))
console.log(maxOperations([1, 2, 3, 4], 5))
console.log(maxOperations([1, 1, 4, 4], 5))