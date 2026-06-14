const http = require('http') //creats httpmodule to fetch request to browser
const fs = require("fs")// access to the file system for read,write,delete
const path = require("path")
 


const port = 3000 // its assigned port to run a server

const server = http.createServer((req, res) => {
    const filePath = path.join(
        __dirname, req.url === "/" ? "index.html" : req.url //ternary operator if browser fetch localhost:3000
    );
    
    const extName = String(path.extname(filePath)).toLowerCase();// it gets extension of files eg.  .html

    const mimeTypes = { // that meqns the server supports following types of files
        '.html':'text/html',
        '.css':'text/css',
        '.js':'text/javascript',
        '.png':'image/png',
    }

    const contentType = mimeTypes[extName] || 'application/octet-stream';


    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === "ENOENT") {
                res.writeHead(404, { "content-type": contentType })
                res.end("404:file not found BRoooo")
            }
            
        } else {
            res.writeHead(200, { "content-type": contentType });
            res.end(content,"utf-8")
        }
    })
}); 
// the server is created then we have to attah this server to the port;

server.listen(port, () => {
    console.log(`Server is Listening on port ${port}`)
})