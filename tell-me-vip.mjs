
import fs from 'fs/promises'

import   path from 'path'
    let arg = process.argv[2] ? process.argv[2] : "."


try {

    const entrie = await fs.readdir(arg)
    const all = entrie.map(namefile => {
        let patth = path.join(arg, namefile)
        return fs.readFile(patth, "utf-8").then(value => JSON.parse(value)).catch(err =>err)
    })

    const allresponse = await  Promise.all(all)
    let res = allresponse.map((element,i) => {
        if (element && element.answer ==='yes') {
            return entrie[i]
        }
    })
    res = res.filter(eleme => eleme !==undefined)

   let result = res.map((word) => {
        word = word.replace(/[.].+/g, '')
        let arr2 = word.split('_')
        return arr2.reverse().join(' ')
    })

    result.sort()

    result = result.map((element, i) => {
        return `${i + 1}. ${element}`
    })
    let finalmoutput = result.join('\n')
    try {
        await fs.writeFile('vip.txt', finalmoutput)
    } catch (err) {
        console.error(err);

    }

} catch (err) {
    console.error(err);

} 