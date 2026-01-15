// const http = require('http');
// const fs = require('fs');
// const url = require('url');
const express=require('express');
const app=express();
app.get("/", (req, res)=>{
     return res.send(`Home page ${req.query.name}`)
}),
app.get("/about", (req, res)=>{
    return res.send("About page")
})

// const myServer = http.createServer((req, res) => {
//   const parsedUrl = url.parse(req.url, true);
//   const path = parsedUrl.pathname;

//   const log = `${Date.now()}: ${req.method} : ${path}\n`;

//   fs.appendFile('log.txt', log, (err) => {
//     if (err) console.log(err);

//     switch (path) {
//       case '/':
//         res.end('Home Page');
//         break;

//       case '/about':
//         res.end('About Page');
//         break;

//       case '/contact':
//         res.end('Contact Page');
//         break;

//       default:
//         res.end('404 Page Not Found');
//     }
//   });
// });
// const myServer=http.createServer(app);
// myServer.listen(8000, () => {
//   console.log('server started');
// });
app.listen('8000', ()=>{console.log("server stared")})