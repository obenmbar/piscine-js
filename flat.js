const flat = (arr, n = 1) => {
    let index = 0
    let newarray = []
   let  isinfinite = true
    while (index < n && isinfinite) {
        newarray = []
        isinfinite = false
        for (let va = 0; va < arr.length; va++) {
          let  element = arr[va]
            if (!(va in arr)) {
                continue;
            }
            if (Array.isArray(element)) {
                isinfinite =true
                for (let ind = 0; ind < element.length; ind++) {
                    let value = element[ind]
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
        if (!isinfinite){
            break
        }
    }
    return arr
}
console.log(flat([12,[[]]],1/0))