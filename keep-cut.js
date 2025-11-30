const cutFirst = (str) => {
    let index = 2
    let res = ""
    while (index < str.length) {
        res += str[index]
        index++
    }
    return res
}
const cutLast = (str) => {
    let res = String()
    for (let i = 0; i < str.length - 2; i++) {
        res += str[i]
    }
    return res
}
const cutFirstLast = (str) => {
    let res = ''
    for (let i = 2; i < str.length - 2; i++) {
        res += str[i]
    }
    return res
}

const keepFirst = (str) => {
    if (str.length <= 2) {
        return str
    }
    let result = ""
    let i = 0
    while (i < 2) {
        result += str[i]
        i++
    }
    return result
}
const keepLast = (str) => {
    if (str.length <= 2) {
        return str
    }
    let result = ''
    for (let i = str.length - 2; i < str.length; i++) {
        result += str[i]
    }
    return result
}
const keepFirstLast = (str) => {
    if (str.length <= 4) {
        return str
    }
    let res = String()
    res = keepFirst(str) + keepLast(str)
    return res
}
console.log(keepFirstLast("othmane"))