const countLeapYears = (date) => {
    let count = 0
    let yersindex = 1
 
    while (date.getFullYear() != yersindex) {
        if ((yersindex % 4 === 0 && yersindex % 100 !== 0) || yersindex % 400 === 0) {
            count++
        }
        yersindex++
    }
    return  count
}
