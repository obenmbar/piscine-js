const indexOf = (arr, va) => {
    let index = 0
    for (let char of arr) {
        if (char === va) {
            return index
        }
        index++
    }
    return -1
}
const lastIndexOf = (arr, val) => {
    for (let i = arr.length - 1; i >= 0; i--) {
        return (arr[i] === val) ? i : -1
    }
}

const includes = (arr, val) => {
    for (let char of arr) {
        if (char === val) return true
    }
    return false
}

