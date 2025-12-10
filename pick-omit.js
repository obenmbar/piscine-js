const pick = (obj, arrstr) => {
    const newobj = {}
    if (typeof(arrstr) === "string"){
        arrstr = arrstr.split(' ')
    }
    const nekey = Object.keys(obj).filter((key) => {
        return arrstr.includes(key)
    })

    for(let val of nekey){
        newobj[val] = obj[val]
    }

    return newobj
}


const omit = (obj, arrstr) => {
      if (typeof(arrstr) === "string"){
        arrstr = arrstr.split(' ')
    }
    const newobj = {}
    const nekey = Object.keys(obj).filter((key) => {
        return !arrstr.includes(key)
    })

     for(let val of nekey){
        newobj[val] = obj[val]
    }

    return newobj
}
