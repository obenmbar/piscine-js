const MS_PER_DAY = 1000 * 60 * 60 * 24
const newWeekDays = [
    'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
    'secondMonday', 'secondTuesday', 'secondWednesday', 'secondThursday', 'secondFriday', 'secondSaturday', 'secondSunday'
]
const addWeek = (date) => {
    const epochdate = new Date('0001-01-01')
    const msdiff = date.getTime() - epochdate.getTime()
    const totalsDAys = Math.floor(msdiff / MS_PER_DAY)
    const indexDay = totalsDAys % 14
    console.log( date.getDay)
    return newWeekDays[indexDay]

}

const timeTravel = (newdate={ date, hour, minute, second }) => {
newdate.date.setHours(newdate.hour)
newdate.date.setMinutes(newdate.minute)
newdate.date.setSeconds(newdate.second)
return newdate.date
}
