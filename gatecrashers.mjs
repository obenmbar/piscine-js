import http from 'http'
import fs from 'fs/promises'
import path from 'path'

const server = http.createServer((req, res) => {
    
    res.setHeader('Content-Type', 'application/json')

    
    if (req.method !== 'POST') {
        res.statusCode = 405 
        res.end(JSON.stringify({ error: 'method not allowed' }))
        return
    }

    
    const guestName = req.url.slice(1)
    if (!guestName || guestName === 'favicon.ico') {
        res.statusCode = 404
        res.end(JSON.stringify({ error: 'not found' }))
        return
    }

    
    const authHeader = req.headers['authorization']
    if (!authHeader) {
        res.statusCode = 401
        res.setHeader('WWW-Authenticate', 'Basic realm="Guests"')
        res.end(JSON.stringify({ error: 'Authorization Required' }))
        return
    }

    const [scheme, encoded] = authHeader.split(' ')
    if (scheme !== 'Basic' || !encoded) {
        res.statusCode = 401
        res.end(JSON.stringify({ error: 'Authorization Required' }))
        return
    }

    const decoded = Buffer.from(encoded, 'base64').toString('utf-8')
    const [name, password] = decoded.split(':')
    const authorizedFriends = ['Caleb_Squires', 'Tyrique_Dalton', 'Rahima_Young']

    if (!authorizedFriends.includes(name) || password !== 'abracadabra') {
        res.statusCode = 401
        res.setHeader('WWW-Authenticate', 'Basic realm="Guests"')
        res.end(JSON.stringify({ error: 'Authorization Required' }))
        return
    }

    
    const bodyParts = []
    req.on('data', (chunk) => bodyParts.push(chunk))

    req.on('end', async () => {
        try {
            const content = Buffer.concat(bodyParts).toString()
            
            
            await fs.mkdir('guests', { recursive: true })
            
            const filepath = path.join('guests', `${guestName}.json`)
            await fs.writeFile(filepath, content)

            
            res.statusCode = 200
            res.end(content) 

        } catch (err) {
            res.statusCode = 500
            res.end(JSON.stringify({ error: "server failed" }))
        }
    })
})

const PORT = 5000
server.listen(PORT, () => {
    console.log(`server started on port ${PORT}`)
})