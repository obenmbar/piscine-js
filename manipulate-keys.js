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
const reduceKeys = (obj, func, acc) => {
    const keys = Object.keys(obj)
    if (acc === undefined) {
        return keys.reduce(func)
    } else {
        return keys.reduce(func, acc)
    }
}