def is_anagram(s: str, t: str):
    if len(s) != len(t):
        return False

    str1 = sorted(s)
    str2 = sorted(t)

    for i in range(0,len(str1)):
        if str1[i] != str2[i]:
            return False
    return True

print(is_anagram('listen','silen'))