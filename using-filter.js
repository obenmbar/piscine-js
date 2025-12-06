const filterShortStateName = (names) => {
    return names.filter((value) => {
        return value.length < 7
    })
}

const filterStartVowel = (text) => {
    const regex = /^[aeiou]/gi
    return text.filter((value) => {
        return regex.test(value)
    })
}

const filter5Vowels = (text) => {
    const regex = /[aeiou]/gi
    return text.filter((value) => {
        const matchs = value.match(regex)
        const count = matchs ? matchs.length : 0
        return count >= 5
    })
}


const filter1DistinctVowel = (char) => {
    const regex = /[aeiou]/gi
    return char.filter((value) => {
        const matchs = value.match(regex)
        if (matchs) {
            let leter = matchs[0][0]
            for (let va of matchs) {
                if (va !== leter) {
                    return false
                }
            }
        } else {
            return false
        }
        return true
    })
}


const multiFilter = (arrobj) => {
    const regex = /^[aeiou]/gi
    const regex2 = /[aeiou]/gi
    return arrobj.filter((value) => {
        if (value.capital.length < 8) return false;
        if (regex.test(value.name)) return false;
        if (!regex2.test(value.tag)) return false;
        if (value.region === 'South') return false;
        return true
    })
}
