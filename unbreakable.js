const split = (str, sep = '') => {
    let arr = []
    if (sep.length === 0) {
        return [...str]
    }
    let result = ""

    if (sep.length === 1) {
        for (let val of str) {
            if (val === sep) {
                arr.push(result)
                result = ""
                continue
            }
            result += val
        }
        if (result !== '') {
            arr.push(result)
        }
        return arr
    }

    for (let v = 0; v < str.length; v++) {
        if (str[v] === sep[0]) {
            if (check(str, v, sep)) {
                arr.push(result)
                result = ''
                v+= sep.length
                
            }
        }
        result += str[v]
    }

    if (result !== '') {
        arr.push(result)
    }
    return arr
}
const check = (str, index, sep) => {
    let sephelp = ''
    let b = 0
    for (let i = index; i < str.length; i++) {
        if (b === sep.length) {
            console.log(sephelp)
            break
        }
        sephelp += str[i]
        b++
    }
    return sephelp === sep
}
const join = (arr, sep = '') => {
    let result = ''
    if (arr.length === 0) {
        return arr
    }

    for (let i = 0; i < arr.length - 1; i++) {
        result += arr[i] + sep
    }
    result += arr[arr.length - 1]
    return result
}


console.log(split('ggg - ddd - b', ' - '))