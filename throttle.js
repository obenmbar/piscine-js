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
  let timeout = null;
  let lastArgs = null;
  let lastThis = null;

  return function(...args) {
    
    lastArgs = args;
    lastThis = this;

    
    if (!timeout) {
      
      
      if (leading) {
        func.apply(this, args);
        
        lastArgs = null; 
      }

      
      const startCoolDown = () => {
        timeout = setTimeout(() => {
          
          if (trailing && lastArgs) {
            func.apply(lastThis, lastArgs);
            lastArgs = null; 
            
            startCoolDown(); 
          } else {
            
            timeout = null;
          }
        }, delay);
      };

      startCoolDown();
    }
  };
}