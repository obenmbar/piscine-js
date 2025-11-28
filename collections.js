const arrToSet = (array) => new Set(array)
const arrToStr = (arr) => arr.join('')
const setToArr = (set) => [...set]
const setToStr = (set) => [...set].join('')
const strToArr = (str) => str.split('')
const strToSet = (str) => new Set(str)
const mapToObj = (map) => Object.fromEntries(map.entries())
const objToArr = (obj) => Object.values(obj)
const objToMap = (objm) => new Map(Object.entries(objm))
const arrToObj = (arr) => { return { ...arr } }
const strToObj = (str) => Object.assign({}, str)

const superTypeOf = (value) => {
    if (value === null) {
        return "null"
    }
    if (Array.isArray(value)) {
        return "Array"
    }
    if (value instanceof Map) {
        return "Map"
    }
    if (value instanceof Set) {
        return "Set"
    }
    if (value === undefined) {
        return "undefined"
    }
    let result = typeof (value)
    return result.charAt(0).toUpperCase() + result.slice(1)
}
console.log(superTypeOf(undefined))

