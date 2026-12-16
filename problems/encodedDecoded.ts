const encoded = (strs: string[]) => {
    let arr = []

    for (let i = 0; i < strs.length; i++) {
        let curr_len = strs[i]?.length
        arr.push(`${curr_len}#${strs[i]}`)
    }
    return decoded(arr.join(''))
}


const decoded = (strs: string) => {
    console.log(strs)
}
console.log(encoded(["Hello", "World"]))