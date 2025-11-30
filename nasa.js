const nasa = (N) => {
    let index = 1
    let result = ""
    while (index < N) {
        if (index % 3 === 0 && index % 5 === 0) {
            result += "NASA" + " "
            index++
            continue
        }
        if (index % 5 === 0) {
            result += "SA" + " "
            index++
            continue
        }
        if (index % 3 === 0) {
            result += "NA" + " "
            index++
            continue
        }
        result += index +" "
        index++
    }
    if (index % 3 === 0 && index % 5 === 0) {
      return   result += "NASA"

    }
    if (index % 5 === 0) {
         return result += "SA"
    }
    if (index % 3 === 0) {
       return  result += "NA"
    }
      result+= index
    return result
}
