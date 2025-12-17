import http from 'http'
import fs from "fs/promises"
import path from "path"
const server = http.createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json')
    let patern = req.url.slice(1)
     if (patern ===  'favicon.ico') {
        res.statusCode = 404
        res.end()
        return
     }
    patern = path.join('guests', patern + '.json')
    try {
        let content = await fs.readFile(patern, 'utf-8')
        res.statusCode = 200
        res.end(content)
    } catch (err) {
        if (err.code === 'ENOENT') {
            res.statusCode = 404
            res.end(JSON.stringify({ error: "guest not found" }))
        } else {
            res.statusCode = 500
            res.end(JSON.stringify({ error: "server failed" }))
        }
    }
})
server.listen(5000, () => {
    console.log('Server is listening on port 5000');
})