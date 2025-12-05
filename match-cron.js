const matchCron = (str , date) => {
    if (typeof(str)!== "string" || !(date instanceof Date)){
        return false 
    }
    const arr = str.split(' ')
let isvalide = false
    if (arr[0]===date.getMinutes()){
       isvalide= true
    }else if(arr[0]!=='*'){
        isvalide =false
    }
      if (arr[1]===date.getHours()){
         isvalide= true
       }else if(arr[1]!=='*'){
        isvalide =false
    }
     if (arr[2]===date.getDate()){
       isvalide= true
    }else if(arr[2]!=='*'){
        isvalide =false
    }
     if (arr[3]===date.getFullYear()){
         isvalide= true
    }else if(arr[3]!=='*'){
        isvalide =false
    }
    if (arr[4] === date.getDay()){
         isvalide= true
    }else if(arr[4]!=='*'){
        isvalide =false
    }
    return isvalide
}
