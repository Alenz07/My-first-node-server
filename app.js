const http = require('http');

const server = http.createServer((req, res) => {
    console.log("server is created");
    res.setHeader("Content-Type","text/html")
    if(req.url=="/"){
        res.end("<h1>Yess</h1>")
    }
    else if(req.url=="/about"){
        res.end("<h1>This is about page</h1>")
    }
    else if(req.url=="/home"){
        res.end("<h1>This is home</h1>")
    }
    else if(req.url=="/node"){
        res.end("<h1>This is my first node server</h1>")
    }
    else{
        res.end("<h1>Page Not Found</h1>")
    }
});

let port = 2000;
server.listen(port, () => {
    console.log("server is running");
});