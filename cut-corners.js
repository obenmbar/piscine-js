const round = (n) => {
    let big = Number(0xfffffffff)
    if (n < big && n > -big) {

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
    } else {
        let half = n /= 2
        let resu = round(half)
        return resu * 2
    }
}

const ceil = (n) => {
    let big = Number(0xfffffffff)
    if (n < big && n > -big) {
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
    } else {
        let half = n /= 2
        let resu = ceil(half)
        return resu * 2
    }

}

const floor = (n) => {
    let big = Number(0xfffffffff)
    if (n < big && n > -big) {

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
    } else {
        let half = n /= 2
        let resu = floor(half)
        return resu * 2
    }
}
const trunc = (n) => {
    let big = Number(0xfffffffff)
    if (n < big && n > -big) {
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

        return (n < 0) ? -count : count
    } else {
        let half = n /= 2
        let resu = trunc(half)
        return resu * 2
    }


}
