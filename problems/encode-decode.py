def encode(strs):
    encoded_str = []
    for s in strs:
        encoded_str.append(f"{len(s)}#{s}")

    print("".join(encoded_str),'hi')
    return encoded_str

        
def decoded(strs):
    answer = []
    i = 0
    while i < len(strs):
        j = i
        while strs[j] != "#":
            j += 1
        length = int(strs[i:j])
        word = strs[j+1 : j + 1 + length]
        answer.append(word)
        i = j + 1 + length
    return answer
        
            




print(encode(["Hello","World"]))
print(encode(['abcdefghijk']))

# def decode(str):
