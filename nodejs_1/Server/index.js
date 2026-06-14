const http = require("http");
const fs = require("fs");
const url = require("url")
const express = require("express");

const server = http.createServer(myHandler);
function myHandler (req, res)  {
    if (req.url === "favcon.ico") return res.end();
    const log = `${Date.now()}:${req.method} ${req.url} New req received \n `
    const myUrl = url.parse(req.url, true) // by parsing we can get all info about our url

    
    fs.appendFile("./log.txt", log, (err) => {
        switch (myUrl.pathname) {
            case "/":
                if(req.method === 'GET') res.end("Homepage");
                break;
            case "/about":
                const userName = myUrl.query.myname; //when we pass myname= .. in url 
                res.end(`hi ${userName}`);
                break;
            
            case "/contact":
                res.end("contact-us")
                break;
            case "/search":
                const search = myUrl.query.search_query;
                res.end("Here your result for search" + search);
                break;
            case "/signup":
                if (req.method === 'GET') res.end("This is a signup form")
                else if (req.method === 'POST') {
                    //DB query
                    res.end("success");
                }
                break;
            default:
                res.end("404 not found")
        }
      
    })
   
   
}

server.listen(8000, () => {

    console.log("server started")
})