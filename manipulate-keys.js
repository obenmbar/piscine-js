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
        result[key] = obj[func(key)]
    })
    return result
}
const reduceKeys = (obj, func, acc = 0)=>{
    Object.keys(obj).forEach((key) => {
        acc = func(acc, key)
    })

    return acc
}