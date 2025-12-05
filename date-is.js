const isValid = (date) => {
    if ((date instanceof Date) && !isNaN(date) || typeof(date) ===  "number" && !isNaN(date)){

        return true
    }

    return false
}
const isAfter = (Date1, Date2) => {
    if (isValid(Date1) && isValid(Date2)) {
        return Date1.getTime() > Date2.getTime()
    }
    return false
}

const isBefore = (Date1, Date2) => {
    if (isValid(Date1) && isValid(Date2)) {
        return Date1.getTime() < Date2.getTime()
    }
    return false 
}
const isFuture = (date) => {
    const now =  new Date()
    if (isValid(Date)) {
      return now.getTime() < date.getTime()
    }
    return false 
}

const isPast = (date) => {
  const now =  Date.now()
    if (isValid(Date)) {
      return now.getTime() > date.getTime()
    }
    return false 
}
console.log(isValid(NaN))