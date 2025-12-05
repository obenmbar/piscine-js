const firstDayWeek = (number, yearString) => {
    const year = Number(yearString)

    const janfirst = new Date(year, 0, 1)

    const janfirstdayIndex = janfirst.getDay()
    const daysToAdd = (1 - janfirstdayIndex + 7) % 7
    if (number === 1 && daysToAdd > 0) {
        return `01-01-${year}`
    }
    janfirst.setDate(1 + daysToAdd)
    const targetdate = janfirst
    const daysoffset = (number - 2) * 7
    targetdate.setDate(targetdate.getDate() + daysoffset)
    if (targetdate.getFullYear() !== year) {
        return `01-01-${year}`
    }
    const day = targetdate.getDate()
    const month = targetdate.getMonth()+1
    const finalyears = targetdate.getFullYear()
    const formattedday = String(day).padStart(2,'0')
     const formattedMonth = String(month).padStart(2,'0')

    return `${formattedday}-${formattedMonth}-${finalyears}`
}
console.log(firstDayWeek(1, '1000'))
console.log(firstDayWeek(52, '1000'))