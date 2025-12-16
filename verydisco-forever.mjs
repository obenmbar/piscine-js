 import  fs from 'fs/promises'
let arg = process.argv[2]

if (!arg) {
    process.exit()
}
let words = arg.split(' ')


let result = words.map(word=> {
    let len =  Math.ceil(word.length/2)
    let left =  word.slice(0,len)
     let right =  word.slice(len)

     
     return right+left
})

 result =  result.join(' ')
 try {
     await fs.writeFile('verydisco-forever.txt',result)
 } catch (err){
    console.error(err)
 }
 


  
 
 