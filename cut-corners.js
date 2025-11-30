const round = (n) => {
    if (n > 9999999999 || n < -9999999999) {
        return n
    }
    let count = 0
    if (n === Infinity) {
        return 1 / 0
    }
    if (n === -Infinity) {
        return -1 / 0
    }
    let N = Math.abs(n)
    while (N > 1) {
        N -= 1
        count++
    }
    if (n < 0) {
        return (N <= 0.5) ? -count : -(count + 1)
    }
    return (N < 0.5) ? count : ++count
}

const ceil = (n) => {
     if (n > 9999999999 || n < -9999999999) {
        return n
    }
    if (n === Infinity) {
        return 1 / 0
    }
    if (n === -Infinity) {
        return -1 / 0
    }

    let N = Math.abs(n)

    let count = 0

    while (N > 0) {
        N -= 1
        count++
    }
    return (n < 0) ? -(--count) : count
}

const floor = (n) => {
    if (n > 9999999999) {
        return n
    }
    if (n === 1 / 0) {
        return 1 / 0
    }
    if (n === -1 / 0) {
        return -1 / 0
    }
    let N = Math.abs(n)
    let count = 0
    while (N > 1) {
        N -= 1
        count++
    }
    if (n < 0) {
        return -(++count)
    }
    return count
}
const trunc = (n) => {
    if (n > 9999999999 || n < -9999999999) {
        return n
    }

    if (n === Infinity) {
        return 1 / 0
    }
    if (n === -Infinity) {
        return -1 / 0
    }
    let N = Math.abs(n)
    let count = 0
    while (N > 1) {
        N -= 1
        count++
    }
    if (N*10 > 999999999) return n
    return (n < 0) ? -count : count
}
console.log(Math.trunc(4294967295999999999))