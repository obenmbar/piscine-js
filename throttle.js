function throttle(func, delay) {
  let timeout;
  return function(...args) {
    if (!timeout) {
      func.apply(this, args);
      timeout = setTimeout(() => timeout = null, delay);
    }
  };
}
function opThrottle(func, delay, { leading = true, trailing = false } = {}) {
  let timeout, lastArgs, lastThis;
  
  return function(...args) {
    lastArgs = args;
    lastThis = this;
    
    if (!timeout && leading) {
      func.apply(this, args);
    }
    
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      if (trailing && lastArgs) {
        func.apply(lastThis, lastArgs);
      }
      timeout = lastArgs = null;
    }, delay);
  };
}
