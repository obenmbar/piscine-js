const map = (arr, func) => {
    const result = []
    for(let i = 0 ; i < arr.length ; i++){
        result.push(func(arr[i],i,arr))
    }
    return result
}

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
const flatMap = (arr, func) => {
    const map = map(arr,func)
    return flat(map,Infinity)
}
