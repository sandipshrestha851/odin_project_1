const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')

const Port = 8080;
// console.log(__dirname)

const server = http.createServer((req, res) => {

    if (req.url == '/' || req.url == "/index.html") {
        const filepath = path.join(__dirname, '/index.html')
        fs.readFile(filepath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'content-Type': 'text/plain' })
                res.end("Internal Error Ocurred!")
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html' })
            res.end(data)
        })
    } else if (req.url === '/about') {
        const filepath = path.join(__dirname, '/about.html')
        fs.readFile(filepath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'content-Type': 'text/plain' })
                res.end("Internal Error Ocurred!")
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html' })
            res.end(data)
        })
    }else if (req.url === '/contact-me') {
        const filepath = path.join(__dirname, '/contact-me.html')
        fs.readFile(filepath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'content-Type': 'text/plain' })
                res.end("Internal Error Ocurred!")
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html' })
            res.end(data)
        })
    }else {
        const filepath = path.join(__dirname, '/404.html')
        fs.readFile(filepath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'content-Type': 'text/plain' })
                res.end("Internal Error Ocurred!")
                return;
            }
            res.writeHead(404, { 'Content-Type': 'text/html' })
            res.end(data)
        })
    }
})

server.listen(Port, () => {
    console.log(`Server running at port ${Port}`)
})