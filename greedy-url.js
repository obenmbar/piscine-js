const getURL = (dataSet) => {
    const pattern = /https?:\/\/\S+?\.\S+?/g
    return dataSet.match(pattern) || []
}
const greedyQuery = (dataSet) => {
    const pattern = /https?:\/\/\S+?\.\S+?(\/\w*)*\?([-\w=,\[\]]+=[-\w=,\[\]]+)(\&[-\w=,\[\]]+=[-\w=,\[\]]+){2,}/g
    return dataSet.match(pattern) || []
}
const notSoGreedy = (dataSet) => {
     const pattern = /https?:\/\/\S+?\.\S+?(\/\w*)*\?([-\w=,\[\]]+=[-\w=,\[\]]+)(\&[-\w=,\[\]]+=[-\w=,\[\]]+){1,2}/g
    return dataSet.match(pattern) || []
}