const filter = (arr, func) => {
    const result = []
    for (let i = 0; i < arr.length; i++) {
        if (func(arr[i], i, arr)) {
            result.push(arr[i])
        }
    }
    return result
}
const reject = (arr, func) => {
    return filter(arr, (value,index, arr) => !func(value, index, arr))
}
const partition = (arr, func) => {
    const res1 = filter(arr, func)
    const res2 = reject(arr, func)
    return [res1,res2]
}
