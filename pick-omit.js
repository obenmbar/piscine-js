const pick = (obj, arrstr) => {
    const newobj = {}
    const nekey = Object.keys(obj).filter((key) => {
        return arrstr.includes(key)
    })
    newobj.assign(nekey)
    return newobj
}


const omit = (obj, arrstr) => {
    const newobj = {}
    const nekey = Object.keys(obj).filter((key) => {
        return !arrstr.includes(key)
    })
    newobj.assign(nekey)
    return newobj
}