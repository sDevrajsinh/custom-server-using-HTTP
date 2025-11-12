const http = require('http');
const fs = require('fs');
const port = 8080;

const requestHandler = (req, res) => {
    let filename = "";

    switch (req.url) {
        case '/':
            filename = "./home.html";
            break;
        case '/index':
            filename = "./index.html";
            break;
        case '/about':
            filename = "./about.html";
            break;
        case '/contact':
            filename = "./contact.html";
            break;
        default:
            filename = "./404.html";
            break;
    }

    fs.readFile(filename, (err, result) => {
        if (!err) {
            res.end(result);
        } else {
            res.end("File not found");
        }
    });
};

const server = http.createServer(requestHandler);

server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
