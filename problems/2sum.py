def twoSum(num,target):
    obj = {}

    for i in range(0,len(num)):
        find = target - num[i]

        if find in obj:
            return [obj[find],i]
        else:
            obj[num[i]] = i
    return []


print(twoSum([2,7,11,15],9))
print(twoSum([3,2,4],6))