def twoSum(num,target):
    obj = {}
    for i in range(0,len(num)):
        find = target - num[i]
        if find in obj:
            return [i,find]
        else:
            obj[num[i]] = i
    return []



print(twoSum([2,7,11,15],9))