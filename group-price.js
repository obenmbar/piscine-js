const groupPrice = (str) => {
    const price = str.match(/[A-Z]{3}\d+(\.\d+)/g)
    if (!price){
        return []
    }
    const arr = []
    const arr2d = []
    for (let value of price) {
        arr.push(value)
        const prmier = value.match(/(?<=[A-Z])\d+(?=\.)/g)
        arr.push(prmier.shift())
        const deu = value.match(/(?<=\.)\d+/g)
        arr.push(deu.shift())
        arr2d.push([...arr])
        arr.length =0
    }
    return arr2d
}
