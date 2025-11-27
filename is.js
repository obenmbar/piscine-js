
const num = (n) => typeof (n) === "number";
const nan = (n) => Number.isNaN(n);
const str = (st) => typeof (st) === 'string';
const bool = (val) => typeof (val) === "boolean";
const undef = (val) => typeof (val) === "undefined";
const def = function (va) {
    return typeof (va) !== "undefined";
}
function arr(arr) {
    return Array.isArray(arr);
}
const obj = (object) => typeof (object) === "object" && !Array.isArray(object);
const func = (funct) => typeof (funct) === "function";
const truthy = (value) => !!value;
const falsy = (val) => Boolean(val) === false;

// const is = {
//     num,
//     nan,
//     str,
//     bool,
//     undef,
//     def,
//     arr,
//     obj,
//     func,
//     truthy,
//     falsy,
// }


