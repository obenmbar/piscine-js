import fs from 'fs/promises'

let filename = process.argv[2]
let action = process.argv[3]
let output = process.argv[4]

try {
    const input = await fs.readFile(filename, 'utf-8')

    if (action === 'encode') {
        const mybuffer = Buffer.from(input)
        let res = mybuffer.toString('base64')
        let fileout = output ? output : 'cypher.txt'
        await fs.writeFile(fileout, res)
    } else if (action === 'decode') {
        const mybuffer = Buffer.from(input, 'base64')
        let res = mybuffer.toString('utf-8')
        let fileout = output ? output : 'clear.txt'
        await fs.writeFile(fileout, res)
    }

} catch (err) {
    console.error(err);

}