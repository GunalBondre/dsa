function maxArea(height: number[]): number {
    let left = 0
    let right = height.length-1
    let maxWater = 0

    while (left <= right) {
        let minWater = Math.min(height[left]!, height[right]!)
        maxWater = Math.max(maxWater, minWater * (right - left))

        if (height[left]! < height[right]!) {
            left += 1
        } else {
            right -= 1
        }
    }
    return maxWater

};

console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]))