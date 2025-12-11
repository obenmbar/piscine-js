const pronoun = (str) => {
    const pronouns = ['i', 'you', 'he', 'she', 'it', 'they', 'we']
    const result = {}
    str = str.toLowerCase().match(/\w+/g) || []
    for (let i = 0 ; i <str.length; i++) {
        const val = str[i]
       
        if (pronouns.includes(val)) {
            if (!result[val]){
                result[val]= {'word': [], 'count':0}
            }
            if (!pronouns.includes(str[i + 1]) && i + 1 < str.length) {
                result[val].word.push(str[i+1])
                result[val]['count']++
            } else {
                result[val]['count'] += 1
            }

        }

    }
    return result
}
console.log(pronoun('We will rock you'))