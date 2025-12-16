import fs from 'fs/promises'
let arg = process.argv[2]

if (!arg) {
    process.exit()
}
const func = (content) => {
    let words = content.split(' ')


    let result = words.map(word => {
        let len = Math.floor(word.length / 2)
        let left = word.slice(0, len)
        let right = word.slice(len)


        return right + left
    })
    return result
}



try {
   const text =   await fs.readFile('verydisco.txt', "utf-8")
   let  result =  func(text)
    console.log( result.join(' '));
    
} catch (err) {
    console.error(err)
}





