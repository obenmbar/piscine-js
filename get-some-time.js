
const firstDayWeek = (weekNum, yearString) => {

    const year = Number(yearString)

    const dateGuess = 1 + (weekNum - 1) * 7

    const targetDate = new Date(year, 0, dateGuess) 


    while (targetDate.getDay() !== 1) { 
        

        if (targetDate.getFullYear() < year) {
            return `01-01-${yearString}` 
        }
        
        targetDate.setDate(targetDate.getDate() - 1)
    }


    if (yearString.startsWith('00') && weekNum >= 1) {
        targetDate.setDate(targetDate.getDate() + 1)
    }
    

    const day = String(targetDate.getDate()).padStart(2, "0")
    const month = String(targetDate.getMonth() + 1).padStart(2, "0")
    

    const finalYear = yearString.padStart(4, '0') 

    return `${day}-${month}-${finalYear}`
}