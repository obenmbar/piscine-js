function throttle(func, wait) {
  let waiting = false
  return function (...args) {
    if (!waiting) {
      func.apply(this, args)
      waiting = true
      setTimeout(() => {
        waiting = false
      }, wait)
    }
  }
}

function opThrottle(func, wait = 0, options = { trailing: false, leading: false }) {
  let march = false
  return function (...args) {
    if (!march) {
      if (options.leading) {
        func.apply(this, args)

      }
      march = true
      setTimeout(() => {
        if (!options.leading && options.trailing) {
          func.apply(this, args)
        }
        march = false
      }, wait)
    }

  }
}