def longestConsecutive(nums: list[int]) -> int:
    count = set(nums)
        
    longest = 0
    for num in count:
        if num-1 not in count:
            current = 1
            while num + current in count:
                current += 1
                longest = max (longest,current)

    return longest


print(longestConsecutive([100,4,200,1,3,2]))