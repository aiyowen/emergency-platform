const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    let filePath = '.' + req.url;
    
    if (filePath === './') {
        // 显示索引页面
        let html = '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>本地服务器</title>';
        html += '<style>body{font-family:Arial,sans-serif;padding:20px;background:#f0f0f0;}';
        html += 'h1{color:#333;}ul{list-style:none;padding:0;}li{margin:10px 0;}';
        html += 'a{display:inline-block;padding:10px 20px;background:#4ecdc4;color:white;text-decoration:none;border-radius:5px;}';
        html += 'a:hover{background:#45b7d1;}</style></head><body>';
        html += '<h1>本地服务器 - 可用网页</h1>';
        html += '<ul>';
        html += '<li><a href="/emergency-platform-demo.html">🌊 智慧化应急管理平台 (NEW)</a></li>';
        html += '<li><a href="/ecoplatform.html">应急管理平台</a></li>';
        html += '<li><a href="/Whac‑A‑Mole.html">打地鼠游戏</a></li>';
        html += '<li><a href="/car-game.html">汽车游戏</a></li>';
        html += '</ul>';
        html += '</body></html>';
        
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(html, 'utf-8');
        return;
    }

    const extname = path.extname(filePath);
    let contentType = 'text/html';
    switch (extname) {
        case '.js':
            contentType = 'text/javascript';
            break;
        case '.css':
            contentType = 'text/css';
            break;
        case '.json':
            contentType = 'application/json';
            break;
    }

    fs.readFile(filePath, (error, content) => {
        if (error) {
            if(error.code === 'ENOENT') {
                res.writeHead(404);
                res.end('File not found');
            } else {
                res.writeHead(500);
                res.end('Server Error: ' + error.code);
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType + '; charset=utf-8' });
            res.end(content, 'utf-8');
        }
    });
});

const PORT = 8000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
    console.log(`智慧化应急管理平台: http://localhost:${PORT}/emergency-platform-demo.html`);
    console.log(`应急管理平台: http://localhost:${PORT}/ecoplatform.html`);
    console.log(`打地鼠游戏: http://localhost:${PORT}/Whac‑A‑Mole.html`);
    console.log(`汽车游戏: http://localhost:${PORT}/car-game.html`);
});
