import http from 'http'
import fs from 'fs/promises'
import path from 'path'

const MAX_BODY_SIZE = 1024 * 100 

const server = http.createServer((req, res) => {
    
    res.setHeader('Content-Type', 'application/json')
    res.setHeader('Access-Control-Allow-Origin', '*') 

    
    if (req.method !== 'POST') {
        res.statusCode = 405
        return res.end(JSON.stringify({ error: 'method not allowed' }))
    }

    
    const guestName = req.url.slice(1)
    if (!guestName || guestName === 'favicon.ico') {
        res.statusCode = 404
        return res.end(JSON.stringify({ error: 'not found' }))
    }

    
    const contentLength = parseInt(req.headers['content-length'], 10)
    if (contentLength > MAX_BODY_SIZE) {
        res.statusCode = 413 
        return res.end(JSON.stringify({ error: 'request body too large' }))
    }

    
    const authHeader = req.headers['authorization']
    if (!authHeader) {
        res.statusCode = 401
        res.setHeader('WWW-Authenticate', 'Basic realm="Guests"')
        return res.end(JSON.stringify({ error: 'Authorization Required' }))
    }

    const [scheme, encoded] = authHeader.split(' ')
    if (scheme !== 'Basic' || !encoded) {
        res.statusCode = 401
        res.setHeader('WWW-Authenticate', 'Basic realm="Guests"')
        return res.end(JSON.stringify({ error: 'Authorization Required' }))
    }

    let decoded, name, password
    try {
        decoded = Buffer.from(encoded, 'base64').toString('utf-8')
        ;[name, password] = decoded.split(':')
    } catch (err) {
        res.statusCode = 401
        res.setHeader('WWW-Authenticate', 'Basic realm="Guests"')
        return res.end(JSON.stringify({ error: 'Authorization Required' }))
    }

    const authorizedFriends = ['Caleb_Squires', 'Tyrique_Dalton', 'Rahima_Young']

    if (!authorizedFriends.includes(name) || password !== 'abracadabra') {
        res.statusCode = 401
        res.setHeader('WWW-Authenticate', 'Basic realm="Guests"')
        return res.end(JSON.stringify({ error: 'Authorization Required' }))
    }

    
    const bodyParts = []
    let totalSize = 0

    req.on('data', (chunk) => {
        totalSize += chunk.length
        if (totalSize > MAX_BODY_SIZE) {
            req.pause()
            res.statusCode = 413
            res.end(JSON.stringify({ error: 'request body too large' }))
            return
        }
        bodyParts.push(chunk)
    })

    req.on('end', async () => {
        try {
            const content = Buffer.concat(bodyParts).toString()
            
            
            await fs.mkdir('guests', { recursive: true })
            
            const filepath = path.join('guests', `${guestName}.json`)
            await fs.writeFile(filepath, content)

            
            res.statusCode = 200
            res.end(content)

        } catch (err) {
            console.error('Server error:', err)
            res.statusCode = 500
            res.end(JSON.stringify({ error: "server failed" }))
        }
    })

    req.on('error', (err) => {
        console.error('Request error:', err)
        res.statusCode = 400
        res.end(JSON.stringify({ error: "bad request" }))
    })
})

const PORT = 5000
server.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`)
})
