const RNA = (str) => {
    let result = ''
    for (let val of str) {
        switch (val) {
            case 'C':
                result += 'G'
                break;
            case 'G':
                result += 'C'
                break;
            case 'A':
                result += 'T'
                break;
            case 'U':
                result += 'A'
                break;
            default:
                return str
        }
    }
    return result
}
const DNA = (str) => {
   const map =  new Map([[ 'G' ,  'C'] ,[ 'C'  , 'G'], [ 'T' , 'A'],[ 'A' , 'U']])
   let result=''
   for (let val of str) {
    if (!map.has(val)){
        return str;
        
    }
    result += map.get(val)
   }
   return result
}
