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
function opThrottle (func,wait,option={}){
let timer = null
let savedargs = null
let savedthis = null
const startCooldown = () => {
    timer =  setTimeout(()=> {
        if(option.trailing!== false && savedargs){
            func.apply(savedthis,savedargs)
            savedargs = null
            savedthis=null
            startCooldown()
        }else{
            timer = null
        }
    },wait)
}

return function(...args){
    if (timer){
        savedargs = args
        savedthis = this
        return
    }
    if (option.leading !== false){
        func.apply(this,args)
    }else{
        savedargs = args
        savedthis = this
    }
 startCooldown()
}
}