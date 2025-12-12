const flags = (obj) => {
    const result = { alias: {h:'help'}, description: '' }

    Object.keys(obj).forEach((key) => {
        if (!result.alias[key[0]]){
            result.alias[key[0]] = key
        }
        
    })

    if (obj.help) {
        obj.help.forEach((element) => {
            let des = ''
            des = `-${element[0]}, --${element}: ${obj[element]}`
            if (result.description === ''){
                 result.description = des
            }else{
                 result.description += ', ' + des
            }
               
        })
    }else {
        Object.keys(obj).forEach((element) => {
            let des = ''
            des = `-${element[0]}, --${element}: ${obj[element]}`
            if (result.description === ''){
                 result.description = des
            }else{
                 result.description += ', ' + des
            }
               
        })
    }
    return result
}
console.log(flags({
  multiply: 'multiply the values',
  divide: 'divides the values',
  help: ['divide']
}));
