def minSubArrayLen(nums,target):
    left = 0
    minLen = float('inf')
    currentsum = 0
    for i in range(0,len(nums)):
        currentsum += nums[i]
        while currentsum >= target:
            minLen = min(minLen,i-left+1)
            currentsum -= nums[left]
            left += 1
    return minLen




print(minSubArrayLen([2,3,1,2,4,3],7))