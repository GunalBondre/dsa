function reverseVowels(s: string): string {
  const arr: string[] = s.split('')
  const vowels = new Set(["a", "e", "i", "o", "u"])
  let left = 0
  let right = arr.length - 1

  while (left < right) {

    while (left < right && !vowels.has(arr[left]!.toLowerCase())) left += 1
    while (left < right && !vowels.has(arr[right]!.toLowerCase())) right -= 1

    if (left < right) {
      [arr[left], arr[right]] = [arr[right]!, arr[left]!]
      left += 1
      right -= 1
    }
  }
  return arr.join('')
}



console.log(reverseVowels("IceCreAm"))
