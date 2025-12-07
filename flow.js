const flow =(arr) => {
    const firstfunc = arr[0]
    const restfunc = arr.slice(1)
    return (...x) =>{
        const initialisation = firstfunc(...x)

        return rest.reduce((acc, func) => func(acc),initialisation)
    }
}