const filterValues = (obj, callbackfunc) => {
    const result = {}
    Object.keys(obj).forEach((key) => {
        if (callbackfunc(obj[key])) {
            result[key] = obj[key]
        }
    })
    return result
}

const mapValues = (obj, func) => {
    const result = {}
    Object.keys(obj).forEach((key) => {
        result[key] = func(obj[key])
    })
    return result
}
const reduceValues = (obj, func, acc = 0)=>{
    Object.keys(obj).forEach((key) => {
        acc = func(acc, obj[key])
    })

    return acc
}