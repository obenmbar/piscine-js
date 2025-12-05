const matchCron = (str , date) => {
    if (typeof(str)!== "string" || !(date instanceof Date)){
        return false 
    }
    const arr = str.split(' ')
let isvalide = false
    if (arr[0]===date.getMinutes()){
       isvalide= true
    }
      if (arr[1]===date.getHours()){
         isvalide= true
       }
     if (arr[2]===date.getDate()){
       isvalide= true
    }
     if (arr[3]===date.getFullYear()){
         isvalide= true
    }
    if (arr[4] === date.getDay()){
         isvalide= true
    }
    return isvalide
}
