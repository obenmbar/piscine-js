const debounce = (func, wait) => {
    let timeout;
    return function (...args) {
        clearTimeout(timeout)
        timeout = setTimeout(() => {
            func.apply(this, args)
        }, wait)
    }
}

function opDebounce(func, wait, options = {}) {
    let timer
    return function (...args) {
        const calnow = options.leading && !timer
        clearTimeout(timer)
        timer = setTimeout(() => {
            timer = null

            if (!options.leading) {
                func.apply(this, args)
            }

        }, wait)
        if (calnow) {
            func.apply(this, args)
        }
    }
}