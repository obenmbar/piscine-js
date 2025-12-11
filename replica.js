
const isobject = (val) => Object.prototype.toString.call(val) === '[object Object]'

const replica = (target, ...obj) => {
    obj.forEach((source) => {
        for (let key in source) {
            let val = source[key]
            if (isobject(val)) {
                if (!isobject(target[key])) {
                    target[key] = {}
                }
                replica(terget[key], val)
            } else if (Array.isArray(val)) {
                if (!Array.isArray(target[key])) {
                    target[key] = []
                }
                replica(target[key], val)
            } else {
                terget[key] = val
            }
        }
    })
    return target
}