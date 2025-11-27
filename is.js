
const is = {
    num :(n) => typeof (n) === "number",
    nan:(n) => Number.isNaN(n),
    str:(st) => typeof (st) === 'string',
    bool: (val) => typeof (val) === "boolean",
    undef:(val) => typeof (val) === "undefined",
    def:function (va) {
    return typeof (va) !== "undefined"
},
    arr:(arr)=> Array.isArray(arr),
    obj:(object) => typeof (object) === "object" && !Array.isArray(object),
    func:(funct) => typeof (funct) === "function",
    truthy:(value) => !!value,
    falsy:(val) => Boolean(val) === false,
}
