const filterKeys = (obj, callbackfunc) => {
    const result = {}
    Object.keys(obj).forEach((key) => {
        if (callbackfunc(key)) {
            result[key] = obj[key]
        }
    })
    return result
}

const mapKeys = (obj, func) => {
    const result = {}
    Object.keys(obj).forEach((key) => {
        result[func(key)] = obj[key]
    })
    return result
}
const reduceKeys = (obj, func, acc = '')=>{
    Object.keys(obj).forEach((key) => {
        acc = func(acc, key)
    })

    return acc
}