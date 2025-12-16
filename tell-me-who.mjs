
import fs from 'fs/promises'

let arg = process.argv[2] ? process.argv[2] : "."


try {

    const entrie = await fs.readdir(arg)

    const result = entrie.map((word) => {
        word = word.replace(/[.].+/g, '')
        let arr2 = word.split('_')
        return arr2.reverse().join(' ')
    })
    result.sort()
    result.forEach((element, i) => {
        console.log(`${i + 1}. ${element}`);

    })
} catch (err) {
    console.error(err);

} 