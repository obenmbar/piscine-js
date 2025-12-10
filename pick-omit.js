const pick = (obj, arrstr) => {
    const newobj = {}
    const nekey = Object.keys(obj).filter((key) => {
        return arrstr.includes(key)
    })

    for(let val of nekey){
        newobj[val] = obj[val]
    }

    return newobj
}


const omit = (obj, arrstr) => {
    const newobj = {}
    const nekey = Object.keys(obj).filter((key) => {
        return !arrstr.includes(key)
    })
    
     for(let val of nekey){
        newobj[val] = obj[val]
    }

    return newobj
}