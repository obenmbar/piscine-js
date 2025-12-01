const sameAmount = (str, reg1, reg2) => {
    reg1 = new RegExp(reg1, "g")
    reg2 = new RegExp(reg2, "g")
    const nreg1 = str.match(reg1)

    const nreg2 = str.match(reg2)
    i
    if (nreg1 === null && nreg2 === null) {
        return false
    }
    if (nreg2 === null) {
        nreg2.length = 0
    }
    if (nreg1 === null) {
        nreg1.length = 0
    }
    return (nreg1.length === nreg2.length)
}
