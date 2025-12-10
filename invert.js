const invert = (obj) =>  {
     const keyvalue =  Object.entries(obj)
     const result = []
    for( let val of keyvalue){
         result.push(val.reverse())
    }
    return Object.fromEntries(result)
}