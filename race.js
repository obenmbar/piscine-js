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
    if (count === 0 || promise.length === 0) {
        return []
    }
    return new Promise((resolve, reject) => {
        const result = []
        let cont = 0
        promise.forEach((element, i) => {
            Promise.resolve(element).then((value) => {
                result.push({
                    index: i,
                    valuee: value
                })
                cont++
                if (cont === count) {
                    result.sort((a,b) => a.index - b.index)
                    result = result.map((obj)=> obj.valuee)
                    resolve(result)
                }
            }).catch(err => {
                reject(err)
            })
        })
    })
}