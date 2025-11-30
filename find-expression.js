

const findExpression = (number) => {
    if (number <= 0) {
        return undefined
    }
    return findPath(1, "1", number)
}

const findPath = (num, path, number) => {
    if (num === number) {
        return path
    }

    if (num > number) {
        return undefined
    }
    const add4 = ' +4'
    const mul2 = ' *2'

    let result1 = findPath(num + 4, path + add4, number)
    if (result1 !== undefined) {
        return result1
    }
    let result2 = findPath(num * 2, path + mul2, number)
    return result2
}

