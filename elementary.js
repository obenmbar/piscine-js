const multiply = (a, b) => {
    let i = 0
    let res = 0
    let valid = (a < 0 && b < 0 || (a > 0 && b > 0))
    if (a < 0) {
        a = -a
    }

    if (b < 0) {
        b = -b
    }
    while (i < b) {
        res += a
        i++
    }

    if (valid) return res
    return -res
}

const divide = (a, b) => {
    let i = 0
    let valid = (a < 0 && b < 0 || (a > 0 && b > 0))
    if (b === 0 && a !== 0) {
        return Infinity
    }
    if (b === 0 && a !== 0) {
        return -Infinity
    }
    if (a < b) {
        return 0
    }

    let A = Math.abs(a)
    let B = Math.abs(b)
    while (A > 0) {
        A -= B
        i++
    }

    if (valid) return i
    return -i

}
const modulo = (a, b) => {
    if (b === 0) {
        return 0
    }
    if (a < 0) {
        return -modulo(-a, b)
    }
    if (a < 0 && b < 0) {
        return modulo(-a, -b)
    }
    if (b < 0) {
        return modulo(a, -b)
    }
    return (a - b < 0) ? a : modulo(a - b, b)
}
console.log(divide(34, 38))

