function reverseWords(s: string): string {
    let str = s.split(' ')
    let rev = ''

    for(let i=str.length-1;i>=0;i--){
        if(str[i] !== '')
        rev += str[i] + ' '
    }

    return rev.trim()
};

console.log(reverseWords("  hello world  "))