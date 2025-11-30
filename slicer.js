const slice = (value, start = 0, end = value.length ) => {
    if (end < 0) {
        end = value.length + end
    }
    if (start < 0) {
        start = value.length + start
    }
if (typeof (value) === "string"){
      let str = ''
            for (let i = start; i < end; i++) {
                str += value[i]
            }
            return str
}
        if  (Array.isArray(value)){
            let arr = []
            for (let i = start; i < end; i++) {
                arr.push(value[i])
            }
            return arr
        }
            
        return value

}
