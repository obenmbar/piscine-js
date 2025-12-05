const dayOfTheYear = (date) => {
    count = 0
    const day = date.getUTCDate()

    const mont =  date.getUTCMonth()+1

    const ex =  mont * day 
    while (count != ex ){
        count++
    }

    return count 
}
 dayOfTheYear(new Date('0001-01-01'))