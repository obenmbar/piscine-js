const sign = (a) => {
    if (a >0){
        return 1
    }else if (a<0) {
        return -1
    }
    return 0
} 
const sameSign = (a,b) => {
if (sign(a) === sign(b)) {
    return true
}
return false
}