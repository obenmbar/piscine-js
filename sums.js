const sums = (number) => {
    if (number <= 0) {
        return (number === 0) ? [] : undefined
    }

    const partition = []
    const allpartition = []

    find(number , partition, allpartition, 1)
     allpartition.pop()
    return allpartition
}
const find = (rest, partition, allpartition, min) => {
    if (rest === 0) {
        allpartition.push([...partition]) 
        return 
    }
    if (rest < 0) {
        return
    }
    for (let i = min; i <=rest; i++) {
        partition.push(i)
        find(rest - i, partition, allpartition, i)
        partition.pop()
    }
}
