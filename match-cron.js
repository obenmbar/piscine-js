
const matchCron = (str, date) => {
    if (typeof (str) !== "string" || !(date instanceof Date)) {
        return false
    }
    
    const arr = str.split(' ')
    
    if (arr.length !== 5 ){
        return false
    }
    

    let isvalide = true 

    let cronDayOfWeek = date.getDay();
    if (cronDayOfWeek === 0) {
        cronDayOfWeek = 7;
    }
    

    if (arr[0] !== String(date.getMinutes())) {
 
        if (arr[0] !== '*') {
          return false 
        }
    }

    if (arr[1] !== String(date.getHours())) {
        if (arr[1] !== '*') {
          return  false 
        }
    }


    if (arr[2] !== String(date.getDate())){
        if (arr[2] !== '*') {
            return  false 
        }
    }

  
    if (arr[3] !== String(date.getMonth()+1)) {
        if (arr[3] !== '*') {
            return  false 
        }
    }


    if (arr[4] !== String(cronDayOfWeek)) {
        if (arr[4] !== '*') {
            return false
        }
    }
  
    return isvalide
}