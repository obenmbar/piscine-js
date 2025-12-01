const sameAmount = (str, reg1, reg2) => {
    const nreg1 = str.match(reg1)
    if (nreg1 === null) {
        return false
    }
    const nreg2 = str.match(reg2)
    if (nreg2 === null) {
        return false
    }
    return (nreg1.length === nreg2.length)
}
