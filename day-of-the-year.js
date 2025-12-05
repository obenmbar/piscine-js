const dayOfTheYear = (date) => {

    let count = 1
   

    while(date.getUTCMonth() !== 0 || date.getUTCDate() !== 1) {
   
        date.setUTCDate(date.getUTCDate() - 1)
        
             count++
       
    }
    
    
    return count 
}

