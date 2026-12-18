const longestSub = (s: string) => {
    let set = new Set()
    let left = 0
    let maxLen = 0

    for (let right = 0; right < s.length; right++) {
        while (set.has(s[right])) {
            set.delete(s[left])
            left += 1
        }
        set.add(s[right])
        maxLen = Math.max(maxLen, right - left + 1)
    }
}

console.log(longestSub('pwwkew'))