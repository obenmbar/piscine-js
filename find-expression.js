const findExpression = (number) => {
    const add4 = '+4'
    const mul2 = '*2'
    let result = ""
    if (number <0){
        return  undefined
    }
    while (number % 4 === 0 && number !== 4 && number !== 0) {
        result += add4
        number = number - 4
    }
    while (number % 2 === 0 && number !== 0) {
        result = mul2 + result
        number = number / 2
    }
   
    if (number !== 1) {
        return undefined
    }
    result = "1" + result
    return result
}
