const interpolation = (obj = { step, start, end, callback, duration }) => {
    let step = obj.step
    let start = obj.start
    let end = obj.end
    let callback = obj.callback
    let duration = obj.duration

    let delta = (end - start) / step
    let delay = duration / step
    let curentstep = 0
    let id = setInterval(() => {
        if (curentstep < step) {
            let x = start + ((curentstep +1)* delta)
            let y = curentstep * delay
            callback([x, y])
            curentstep++
        } else {
            clearInterval(id)
        }

    },delay)
}