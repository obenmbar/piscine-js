const flat = (arr, n = 1) => {
    let index = 0
    let newarray = []
    if (n === 1 / 0) {
        n = arr.length
    }
    while (index < n) {
        newarray = []
        for (let va = 0; va < arr.length; va++) {
            element = arr[va]
            if (!(va in arr)) {
                continue;
            }
            if (Array.isArray(element)) {
                for (let ind = 0; ind < element.length; ind++) {
                    value = element[ind]
                    if (!(ind in element)) {
                        continue;
                    }
                    newarray.push(value)
                }
                continue;
            }
            newarray.push(element)
        }
        arr = newarray
        index++
    }
    return arr
}
console.log(flat([1]))