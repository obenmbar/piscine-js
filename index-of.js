const indexOf = (arr, va, i=0) => {
    let index = 0
    for (let char of arr) {
        if (index<i) {
            index++
            continue
        }
        if (char === va) {
            return index
        }
        index++
    }
    return -1
}
const lastIndexOf = (arr, val,end = arr.length-1) => {

    for (let i = end ; i >= 0; i--) {
      if (arr[i] === val)return i
    }
    return -1
}

const includes = (arr, val) => {
    for (let char of arr) {
        if (char === val) return true
    }
    return false
}

  