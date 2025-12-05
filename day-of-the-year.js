const dayOfTheYear = (date) => {

    let count = 2
   

    while(date.getMonth() !== 0 || date.getDate() !== 1) {
   
        date.setDate(date.getDate() - 1)
        
             count++
       
    }
    
    
    return count 
}

console.log(dayOfTheYear(new Date('1664-08-09')))