const flags = (obj) => {
    const result = { alias: {}, description: '' }

    Object.keys(obj).forEach((key) => {
        result.alias[key[0]] = key
    })

    if (obj.help) {
        obj.help.forEach((element) => {
            let des = ''
            des = `-${element[0]}, --${element}: ${obj[element]}`
            if (result.desdescription === ''){
                 result.desdescription = des
            }else{
                 result.desdescription += ', ' + des
            }
               
        })
    }else {
        Object.keys(obj).forEach((element) => {
            let des = ''
            des = `-${element[0]}, --${element}: ${obj[element]}`
            if (result.desdescription === ''){
                 result.desdescription = des
            }else{
                 result.desdescription += ', ' + des
            }
               
        })
    }
    return result
}
