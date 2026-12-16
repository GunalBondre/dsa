def topK(nums,k):
    count = {}

    for num in nums:
        count[num] = (count.get(num,0)) + 1

    buckets = [[] for _ in range(len(nums) + 1)]
    for num, c in count.items():
        buckets[c].append(num)
    print(buckets)

    ans = []
    for i in range(len(buckets)-1,0,-1):
        for num in buckets[i]:
            if len(ans) >= k:
                break
            ans.append(num)
    return ans


print(topK([1,2,1,2,1,2,3,1,3,2],2))