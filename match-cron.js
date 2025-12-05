const matchCron = (str, date) => {
    if (typeof (str) !== "string" || !(date instanceof Date)) {
        return false
    }
    const arr = str.split(' ')
    if (arr.length !== 5 ){
        return false
    }
    let isvalide = false
    if (arr[0] === String(date.getMinutes())){
        isvalide = true
    } else if (arr[0] !== '*') {
        isvalide = false
    }
    if (arr[1] === String(date.getHours())) {
        isvalide = true
    } else if (arr[1] !== '*') {
        isvalide = false
    }
    if (arr[2] === String(date.getDate() + 1)){
        isvalide = true
    } else if (arr[2] !== '*') {
        isvalide = false
    }
    if (arr[3] === String(date.getFullYear())) {
        isvalide = true
    } else if (arr[3] !== '*') {
        isvalide = false
    }
    if (arr[4] === String(date.getDay())) {
        isvalide = true
    } else if (arr[4] !== '*') {
        isvalide = false
    }
    return isvalide
}
