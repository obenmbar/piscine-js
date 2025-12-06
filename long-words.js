const longWords = (arr) => {
  return arr.every((x)=> x.length >=5)
}
const oneLongWord = (arr) => {
return arr.some((x)=> x.length >=10)
}
const noLongWords =(arr) => {
 return arr.every((x)=> x.length < 7)
}