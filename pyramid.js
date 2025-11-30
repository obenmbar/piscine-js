const pyramid = (str, n) => {
   let  index = 1

    let resulet = ''
    while (index <= n) {
        
    
        for (let i = 1; i <= (n - index)*str.length; i++) {
            resulet += ' '
        }
        for (let j = 1 ; j<= (index*2)-1 ; j++){
            resulet  += str
        }
        if (index!==n){
              resulet+='\n'
        }
          
      index++
    }
    return resulet
}
