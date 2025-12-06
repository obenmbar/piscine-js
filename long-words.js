const longWords = (arr) => {
  for (let element of arr){
     if (element.length < 5){
            return false
        }
  }
    return true
}
const oneLongWord = (arr) => {
for (let element of arr){
      if (element.length >= 10 ){
        return true
    }
}
return false
}
const noLongWords =(arr) => {
    for(let val of arr) {
        if(val.length >7){
            return false
        }
      
    } 
     return true
}