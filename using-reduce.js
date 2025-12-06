const adder = (arr,n=0) => {
    return arr.reduce((accumulator, value) => accumulator+value,n)
}
console.log(adder([9, 24, 7, 11, 3], 10));


const sumOrMul = (arr, n=0) => arr.reduce((accumulator, value)=>  (value%2 === 0) ? accumulator*value : accumulator+value , n)

const funcExec = (arrfunc,n=0) => {
    return arrfunc.reduce((acumulator, value) => value(acumulator),n)
}