function maxVowels(s: string, k: number): number {
    let str = s.split('')
    let vowels = new Set(['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'])
    let count = 0
    let maxCount = 0

    for (let j = 0; j < k; j++) {
        if (vowels.has(str[j]!)) {
            count += 1
        }
    }
    maxCount = count

    for (let i = k; i < str.length; i++) {

        if (vowels.has(str[i - k]!)) count -= 1
        if (vowels.has(str[i]!)) count += 1

        maxCount = Math.max(maxCount, count)

    }

    return maxCount
};


// Basic examples
console.log(maxVowels("abciiidef", 3)) // 3
console.log(maxVowels("aeiou", 2)) // 2
console.log(maxVowels("leetcode", 3)) // 2

// No vowels at all
console.log(maxVowels("rhythms", 4)) // 0

// All vowels
console.log(maxVowels("aeiou", 3)) // 3

// Window size equals string length (only one window)
console.log(maxVowels("aeiou", 5)) // 5
console.log(maxVowels("abcde", 5)) // 2

// Single character strings
console.log(maxVowels("a", 1)) // 1
console.log(maxVowels("b", 1)) // 0

// k = 1 (best window is just one char)
console.log(maxVowels("abcde", 1)) // 1
console.log(maxVowels("xyz", 1)) // 0

// Best window at the very start
console.log(maxVowels("aeiobcdf", 4)) // 4

// Best window at the very end (last window must be checked)
console.log(maxVowels("bcdfaeiou", 4)) // 4

// Best window in the middle
console.log(maxVowels("bcaeioxyz", 3)) // 3

// Uppercase vowels
console.log(maxVowels("AEIOU", 3)) // 3
console.log(maxVowels("aBcDeFiOu", 4)) // 3 ("eFiO")

// Alternating vowel/consonant
console.log(maxVowels("ababababa", 2)) // 1
console.log(maxVowels("ababababa", 3)) // 2

// Repeated same vowel
console.log(maxVowels("aaaaaa", 4)) // 4

// Empty string
console.log(maxVowels("", 3)) // 0

// k = 0
console.log(maxVowels("aeiou", 0)) // 0

// k larger than string length (counts all vowels)
console.log(maxVowels("aeiou", 10)) // 5
