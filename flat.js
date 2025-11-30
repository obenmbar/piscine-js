const flat = (arr, n = 1) => {
    let index = 0
    let newarray = []
 if (n === 1/0){
    n= arr.length
 }
    while (index < n) {
         newarray = []
        for (let element of arr) {
            if (Array.isArray(element)){
                for (let value of element){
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
  