const deepCopy = (value) => {
    if (Object.prototype.toString.call(value) !== '[object Object]' && !Array.isArray(value)) {
        return value
    }
    const copy = (Array.isArray(value)) ? [] : {}
    for (let key in value) {
        copy[key] = deepCopy(value[key])
    }
    return copy
}