const http = require('http');

const server = http.createServer((req, res) => {
    console.log("server is listening on port 5000");
    console.log(req.url);

    if (req.url === '/') {
        res.end("Welcome to our home page");
    } else if (req.url === '/about') {
        res.end("Here is our short history");
    } else {
        res.end(`<h1>Oops!</h1><a href="/">Back to home</a>`);
    }
});

server.listen(5000);
