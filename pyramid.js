const pyramid = (str, n) => {
   let  index = 1
    let arr = []
    while (index <= n) {
        let resulet = ''
    
        for (let i = 1; i <= n - index; i++) {
            resulet += ' '
        }
        for (let j = 1 ; j<= (index*2)-1 ; j++){
            resulet  += str
        }
      arr.push(resulet)
      index++
    }
    return arr.join('\n')
}
console.log(pyramid('*', 5))