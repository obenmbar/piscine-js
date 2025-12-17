import http from 'http'
import fs from 'fs/promises'
import path from 'path'

const server = http.createServer((req, res) => {
    
    res.setHeader('Content-Type', 'application/json')

    
    const authHeader = req.headers['authorization']

    if (!authHeader) {
        res.statusCode = 401
        res.end(JSON.stringify({ error: 'Authorization Required' }))
        return
    }

    
    const encoded = authHeader.split(' ')[1]

    if (!encoded) {
        res.statusCode = 401
        res.end(JSON.stringify({ error: 'Authorization Required' }))
        return
    }

    
    const decoded = Buffer.from(encoded, 'base64').toString('utf-8')
    const [name, password] = decoded.split(':')

    const amis = ['Caleb_Squires', 'Tyrique_Dalton', 'Rahima_Young']

    
    if (!amis.includes(name) || password !== 'abracadabra') {
        res.statusCode = 401
        res.end(JSON.stringify({ error: 'Authorization Required' }))
        return
    }

    if (req.method !== 'POST') {
        res.statusCode = 500
        res.end(JSON.stringify({ error: 'server failed' }))
        return
    }

    const guestName = req.url.slice(1)
    if (guestName === 'favicon.ico') {
        res.statusCode = 404
        res.end(JSON.stringify({ error: 'not found' }))
        return
    }

    
    const filepath = path.join('guests', guestName + '.json')
    const bodyParts = []

    req.on('data', (chunk) => {
        bodyParts.push(chunk)
    })

    req.on('end', async () => {
        try {
            
            let content = Buffer.concat(bodyParts).toString()

            
            
            if (content.length === 0 && req.headers['body']) {
                content = req.headers['body']
            }

            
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
    console.log('Server started on port 5000');
})