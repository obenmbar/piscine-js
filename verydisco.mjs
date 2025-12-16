let arg = process.argv[2]

if (!arg) {
    process.exit()
}
let words = arg.split(' ')


  const result = words.map(word=> {
    let len =  Math.ceil(word.length/2)
    let left =  word.slice(0,len)
     let right =  word.slice(len)

     
     return right+left
})

console.log(result.join(' '));
