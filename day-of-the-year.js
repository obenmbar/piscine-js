const dayOfTheYear = (date) => {

    let count = 1
   

    while(date.getUTCMonth() !== 0 || date.getUTCDate() !== 1) {
   
        date.setDate(date.getDate() - 1)
        
             count++
       
    }
    
    
    return count 
}

