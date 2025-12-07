const fold = (arr, func, acumelator) => {
    if (acumelator === undefined) {
        throw new Error('Error')
    }

    for (let i = 0; i < arr.length; i++) {
        acumelator = func(acumelator, arr[i], i, arr)
    }
    return acumelator
}
const foldRight = (arr, func, acumelator) => {
    if (acumelator === undefined) {
        throw new Error('Error')
    }

    for (let i = arr.length - 1; i >= 0; i--) {
        acumelator = func(acumelator, arr[i], i, arr)
    }
    return acumelator
}

const reduce = (arr, func, initialevalue) => {
    if (arr.length < 1) {
        throw new Error('Error')
    }
    let i =0
    let acumelator;
    if (initialevalue !== undefined) {
        acumelator = initialevalue
    }else{
        acumelator=arr[0]
        i++
    }

    for ( i ; i < arr.length; i++) {
        acumelator = func(acumelator, arr[i], i, arr)
    }
    return acumelator
}

const reduceRight = (arr, func, initialevalue) => {
    if (arr.length < 1) {
        throw new Error('Error')
    }
    let i =arr.length-1
    let acumelator;
    if (initialevalue !== undefined) {
        acumelator = initialevalue
    }else{
        acumelator=arr[arr.length-1]
        i--
    }

    for ( i ; i >=0; i--) {
        acumelator = func(acumelator, arr[i], i, arr)
    }
    return acumelator
}
