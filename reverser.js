const reverse = (value) => {
    if (typeof (value) === "string") {
        let result = ''
        for (let val of value) {
            result = val + result
        }
        return result
    } else if (Array.isArray) {
        let arr = []
        for (let val of value) {
            arr.unshift(val)
        }
        return arr
    }
    return value
}
