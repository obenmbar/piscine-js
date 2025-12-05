const sunnySunday = (date) => {


    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    let day = date.getDay()
    if (day === 0) {
        day++
    }
    day %= 6
    if (day === 0) {
        day = 6
    }
    day -= 1
    return days[day]
}
