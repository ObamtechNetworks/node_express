const http = require('http');

const server = http.createServer((req, res) =>{
    if (req.url === '/'){
        return res.end("Welcome to our homepage")
    }

    if (req.url === '/about'){
        return res.end('Here is our short history')
    }
    return res.end(
        `
        <h1>Oops!</h1>
        <p>We can't seem to find the page you are looking for</p>
        <a href="/">Back to Home</a>
        `
    )
    // console.log(req)
    // res.write('Welcome to our home page')
    // res.end()
})

server.listen(5000)