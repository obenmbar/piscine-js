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
        res.end()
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
            res.statusCode = 201
            res.end(content)
        } catch (err) {
            res.statusCode = 500
            res.end(JSON.stringify({ error: "internall server error" }))
        }
    })

})

server.on('error', err => {
    res.statusCode = 500
    res.end(JSON.stringify({ error: `internall server error,${err}` }))
})


server.listen(5000, () => {
    console.log('server started on port 5000');

})