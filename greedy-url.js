const getURL = (dataSet) => {
    const pattern = /https?:\/\/[-\w]+?\.[-\w]+?\S*/g
    return dataSet.match(pattern) || []
}
const greedyQuery = (dataSet) => {
    const pattern =/https?:\/\/([-\w]+)\.([-\w]+?)(\/\w*)*\?([-\w=,\[\]]+=[-\w=,\[\]]+)(\&[-\w=,\[\]]+=[-\w=,\[\]]+){2,}/g
    return dataSet.match(pattern) || []
}
const notSoGreedy = (dataSet) => {
    /https?:\/\/([-\w]+)\.([-\w]+?)(\/\w*)*\?([-\w=,\[\]]+=[-\w=,\[\]]+)(\&[-\w=,\[\]]+=[-\w=,\[\]]+){1,2}/g
    return dataSet.match(pattern) || []
}   
console.log(greedyQuery("https://heloo.com?how=come&same=[123,21]&you=nextperson&id=123312&next=123DSAD&ok=true&notOk=true',"))