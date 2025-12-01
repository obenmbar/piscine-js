const vowelDots = (str) => {
    let vowels = /[aeoiu]/gi
    let result = ''
    for (let value of str) {
     if (vowels.test(value)){
        result+=value+'.'
        continue
     }
     result+=value
    }
    return result
}
