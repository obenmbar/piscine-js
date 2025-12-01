const vowels = /[aeoiu]/gi
const vowelDots = (str) => {
    let result = ''
    for (let value of str) {
        if (value.match(vowels)) {
            result += value + '.'
            continue
        }
        result += value
    }
    return result
}
