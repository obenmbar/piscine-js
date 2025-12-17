import http from 'http'
import fs from 'fs/promises'
import path from 'path'

const server = http.createServer((req, res) => {
    
    const bodyParts = []
    
    req.on('data', (chunk) => {
        bodyParts.push(chunk)
    })
    
    req.on('end', async () => {
        
        res.setHeader('Content-Type', 'application/json')

    
        if (req.method !== 'POST') {
            res.statusCode = 500
            res.end(JSON.stringify({ error: 'method not allowed' }))
            return
        }

        const guestName = req.url.slice(1)
        if (guestName === 'favicon.ico') {
            res.statusCode = 404
            res.end(JSON.stringify({ error: 'not found' }))
            return
        }

        const authHeader = req.headers['authorization']

        if (!authHeader) {
            res.statusCode = 401
            res.setHeader('WWW-Authenticate', 'Basic realm="Guests"')
            res.end(JSON.stringify({ error: 'Unauthorized' }))
            return
        }

        
        const encoded = authHeader.split(' ')[1]
        
        if (!encoded) { 
            res.statusCode = 401
            res.end(JSON.stringify({ error: 'Unauthorized' }))
            return
        }

        const decoded = Buffer.from(encoded, 'base64').toString('utf-8')
        const [name, password] = decoded.split(':')

        const amis = ['Caleb_Squires', 'Tyrique_Dalton', 'Rahima_Young']

        if (!amis.includes(name) || password !== 'abracadabra') {
            res.statusCode = 401
            res.setHeader('WWW-Authenticate', 'Basic realm="Guests"')
            res.end(JSON.stringify({ error: 'Unauthorized' }))
            return
        }

        
        
        try {
            const filepath = path.join('guests', guestName + '.json')
            const buffer = Buffer.concat(bodyParts)
            const content = buffer.toString() 

            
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