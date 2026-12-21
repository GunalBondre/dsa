def longestSequence(nums):
    hash_set = set(nums)

    longest = 0

    for x in hash_set:
        if x-1 not in hash_set:
            current = 1
            while x + current in hash_set:
                current += 1
            longest = max(longest,current)
        

    return longest
        

            
        


print(longestSequence([0,3,7,2,5,8,4,6,0,1]))
print(longestSequence([100,4,200,1,3,2]))