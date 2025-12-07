const flow =(arr) => {
    return (...x) =>{
        return arr.reduce((acc, func) => func(acc),x)
    }
}