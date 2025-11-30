const triangle =( str, n) => {
 let index =1
 let arr =[]
    while(index<=n){
        let res = ''
        for(let i =0 ; i<index ; i++){
            res += str
           
        } 
        index++
        arr.push(res)
    
    }   
     return arr.join('\n')
}
