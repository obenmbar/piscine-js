const adder = (arr,n) => {
    return arr.reduce((accumulator, value) => accumulator+value ,n)
}

const sumOrMul = (arr, n) => arr.reduce((accumulator, value)=>  (value%2 === 0) ? accumulator*value : accumulator+value , n)

const funcExec = (arrfunc,n) => {
    return arrfunc.reduce((acumulator, value) => value(acumulator),n)
}