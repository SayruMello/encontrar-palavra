/**
 * Servidor Local Simples para o Jogo "Encontrar Palavra"
 * Execute com: node server.js
 * Abra no navegador: http://localhost:3000
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const HOST = 'localhost';

// Tipos MIME
const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

// Criar servidor
const server = http.createServer((req, res) => {
    // Normalizar URL
    let urlPath = req.url === '/' ? '/index.html' : req.url;
    let filePath = path.join(__dirname, urlPath);

    // Evitar directory traversal attack
    if (!filePath.startsWith(__dirname)) {
        res.writeHead(403, { 'Content-Type': 'text/plain' });
        res.end('Acesso proibido');
        return;
    }

    // Ler arquivo
    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                // Arquivo não encontrado
                res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(`
                    <!DOCTYPE html>
                    <html>
                    <head>
                        <title>404 - Não Encontrado</title>
                        <style>
                            body { font-family: Arial; text-align: center; padding: 50px; }
                            h1 { color: #e74c3c; }
                        </style>
                    </head>
                    <body>
                        <h1>404 - Página não encontrada</h1>
                        <p>Arquivo: ${urlPath}</p>
                        <a href="/">Voltar ao Jogo</a>
                    </body>
                    </html>
                `);
            } else {
                // Erro ao ler arquivo
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Erro ao ler arquivo: ' + err.message);
            }
        } else {
            // Sucesso
            const ext = path.extname(filePath).toLowerCase();
            const contentType = mimeTypes[ext] || 'application/octet-stream';

            res.writeHead(200, {
                'Content-Type': `${contentType}; charset=utf-8`,
                'Cache-Control': 'no-cache'
            });
            res.end(content);
        }
    });
});

// Iniciar servidor
server.listen(PORT, HOST, () => {
    console.log(`\n╔════════════════════════════════════════════════╗`);
    console.log(`║  🎮 ENCONTRAR PALAVRA - SERVIDOR LOCAL        ║`);
    console.log(`╠════════════════════════════════════════════════╣`);
    console.log(`║  🌐 Acesse: http://${HOST}:${PORT}`);
    console.log(`║  📁 Diretório: ${__dirname}`);
    console.log(`║  ⏹️  Para parar: Ctrl + C`);
    console.log(`╚════════════════════════════════════════════════╝\n`);
});

// Tratamento de erros
server.on('clientError', (err, socket) => {
    if (err.code === 'ECONNRESET' || !socket.writable) {
        return;
    }
    socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
});
