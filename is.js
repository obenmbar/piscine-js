

    is.num = (n) => typeof (n) === "number"
    is.nan = (n) => Number.isNaN(n)
    is.str = (st) => typeof (st) === 'string'
    is.bool = (val) => typeof (val) === "boolean"
    is.undef = (val) => typeof (val) === "undefined"
    is.def = function (va) {
        return typeof (va) !== "undefined"
    }
    is.arr = (arr) => Array.isArray(arr)
    is.obj = (object) => typeof (object) === "object" && !Array.isArray(object) && +object !== 0
    is.func = (funct) => typeof (funct) === "function"
    is.truthy = (value) => !!value
    is.falsy = (val) => Boolean(val) === false

