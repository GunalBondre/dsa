const lastDigit = (arr: number[]) => {
    const normalized = arr.map((x) => {
        while (x % 10 !== 0 && x % 10 !== 2) {
            x += x % 10
        }
        return x
    })

    let first = normalized[0]

    if (first! % 10 === 0) {
        return normalized.every((x) => x === first)
    }

    return normalized.every((x) => x % 10 === 2 && x % 20 === first! % 20);

}

console.log(lastDigit([3, 6, 12]))
console.log(lastDigit([5, 15]))