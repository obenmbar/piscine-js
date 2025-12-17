import http from 'http'
import fs from 'fs/promises'
import path from 'path'


const server = http.createServer((req, res) => {
    res.setHeader('content-type', 'application/json')
    if (req.method !== 'POST') {
        res.statusCode = 403
        res.end(JSON.stringify({ error: 'methode not allowed' }))
        return
    }
    const patern = req.url.slice(1)
    if (patern === 'favicon.ico') {
        res.statusCode = 404
        res.end(JSON.stringify({error : 'no patern'}))
        return
    }
    let otiriser = req.headers.authorization
    if (!otiriser) {
        res.statusCode = 401
        res.end(JSON.stringify({error : 'Unauthorized'}))
        return
    }
    otiriser = otiriser.split(' ')[1]
    const bufferr = Buffer.from(otiriser, 'base64')
    otiriser = bufferr.toString('utf-8')
    let nameetpasword = otiriser.split(':')
    let name = nameetpasword[0]
    let password = nameetpasword[1]

    const amis = ['Caleb_Squires', 'Tyrique_Dalton', 'Rahima_Young']
    if (!amis.includes(name) || password !== 'abracadabra') {
        res.statusCode = 401
        res.end(JSON.stringify({ error: 'Unauthorized' }))
        return
    }

    const filepath = path.join('guests', patern + '.json')
    const debi = []
    req.on('data', (chunk) => {
        debi.push(chunk)
    })

    req.on('end', async () => {
        try {
            const maybuffer = Buffer.concat(debi)
            const content = maybuffer.toString()
            await fs.writeFile(filepath, content)
            res.statusCode = 200
            res.end(content)
        } catch (err) {
            res.statusCode = 500
            res.end(JSON.stringify({ error: "server failed" }))
        }
    })

})

server.on('error', (err) => {
   console.error('Server error:', err)
})


server.listen(5000, () => {
    console.log('server started on port 5000');

})