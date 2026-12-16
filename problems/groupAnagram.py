def groupAnagram(strs):
    hash = {}
    sorted_strs = ["".join(sorted(s)) for s in strs]

    for i in range(0,len(sorted_strs)):
        if sorted_strs[i] in hash:
            hash[sorted_strs[i]].append(strs[i])
        else:
            hash[sorted_strs[i]] = [strs[i]]
    return list(hash.values())

            



print(groupAnagram(["eat","tea","tan","ate","nat","bat"]))