function throttle(func, wait) {
  let waiting = false;
  let lastArgs = null;
  let lastContext = null;

  return function(...args) {
    if (!waiting) {
      
      func.apply(this, args);
      waiting = true;
      lastArgs = null; 
      lastContext = null;

      
      setTimeout(() => {
        waiting = false;
        
        if (lastArgs) {
          
          
          this.apply(lastContext, lastArgs);
        }
      }, wait);
    } else {
      
      lastArgs = args;
      lastContext = this;
    }
  };
}

function opThrottle(func, wait, options = {}) {
  let timeout = null;
  let lastArgs = null;
  let lastContext = null;
  let lastCallTime = 0;

  
  const leading = options.leading !== false; 
  const trailing = options.trailing !== false; 

  const invokeFunc = (time) => {
    lastCallTime = time;
    if (lastArgs) {
      func.apply(lastContext, lastArgs);
      lastContext = lastArgs = null;
    }
  };

  const trailingEdge = () => {
    timeout = null;
    
    if (trailing && lastArgs) {
      invokeFunc(Date.now());
    } else {
      lastArgs = null;
      lastContext = null;
    }
  };

  return function(...args) {
    const now = Date.now();
    lastArgs = args;
    lastContext = this;

    
    
    if (!lastCallTime && !leading) {
      lastCallTime = now;
    }

    const remaining = wait - (now - lastCallTime);

    
    
    if (remaining <= 0 || remaining > wait) {
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;
      }
      lastCallTime = now;
      invokeFunc(now);
    } else if (!timeout && trailing) {
      
      timeout = setTimeout(trailingEdge, remaining);
    }
  };
}
