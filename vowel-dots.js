const vowelDots = (str) => {
    const vowels = /[aeoiu]/gi
    let result = ''
    for (let value of str) {
     if (value.match(vowels)){
        result+=value+'.'
        continue
     }
     result+=value
    }
    return result
}
