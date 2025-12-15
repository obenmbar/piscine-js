const race = (arr = []) => {
    return new Promise((resolve, reject) => {

        arr.forEach(func => {
            Promise.resolve(func).then(val => {
                resolve(val)
            }).catch(err => {
                reject(err)
                return
            })
        })
    }
    )
}
const some = (promise, count) => {
    if ( count === 0) {
       return []
    }else if (promise.length===0){
          return Promise.resolve(undefined)
       
    }
    return new Promise((resolve, reject) => {
         const result = []
         let  cont = 0
         promise.forEach(element => {
            Promise.resolve(element).then((value)=> {
                result.push(value)
                cont++
                if (cont === count){
                    resolve(result)
                }
            }).catch(err=> {
                reject(err)
            })
         })
    })
}