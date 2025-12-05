const dayOfTheYear = (date) => {
    count = 0
    const day = date.getDate()
    const mont =  date.getMonth()+1
    const ex =  mont * day 
    while (count != ex ){
        count++
    }

    return count 
}
console.log(dayOfTheYear(new Date('0001-01-01')))