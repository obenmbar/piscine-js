
const RNA = (str) => {
    let result = ''
    for (let val of str) {
        switch (val) {
            case 'C':
                result += 'G'
                break;
            case 'G':
                result += 'C'
                break;
            case 'A':
                result += 'U'
                break;
            case 'T':
                result += 'A'
                break;
            default:
                return str
        }
    }
    return result
}
const DNA = (str) => {
    const map = new Map([['G', 'C'], ['C', 'G'], ['U', 'A'], ['A', 'T']])
    let result = ''
    for (let val of str) {
        if (!map.has(val)) {
            return str;

        }
        result += map.get(val)
    }
    return result
}

console.log(DNA('AUCG'))