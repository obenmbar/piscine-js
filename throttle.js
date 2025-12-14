function throttle(func, wait) {
    let isthrottle = false
    return function (...args) {
        if (isthrottle) {
            return
        }
        func.apply(this, args)
        isthrottle = true
        setTimeout(() => {
            isthrottle = false
        }, wait)
    }
}
function opThrottle(func, wait, options = {}) {
    let timer = null;
    let lastTime = 0; 

    return function(...args) {
        const now = Date.now();

        
        if (!lastTime && options.leading === false) {
            lastTime = now;
        }

        const remaining = wait - (now - lastTime);
        
        const context = this;

     
        if (remaining <= 0 || remaining > wait) {
            if (timer) {
                clearTimeout(timer);
                timer = null;
            }
            
            lastTime = now;
            func.apply(context, args);
        } 
    
        else if (!timer && options.trailing !== false) {
            timer = setTimeout(() => {
            
                lastTime = options.leading === false ? 0 : Date.now();
                
                timer = null;
                func.apply(context, args);
            }, remaining);
        }
    };
}