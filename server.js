const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Servir archivos estáticos (CSS, imágenes, JS)
app.use(express.static(path.join(__dirname, 'public')));

// Ruta principal - sirve tu HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Otras rutas
app.get('/trama', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Trama - HSR</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <header>
                <a href="/" class="logo">Prueba</a>
                <nav>
                    <a href="/">Home</a>
                    <a href="/trama" class="active">Trama</a>
                    <a href="/eventos">Eventos</a>
                    <a href="/personajes">Personajes</a>
                    <a href="/jades">Jades</a>
                    <a href="/redes">Redes</a>
                </nav>
            </header>
            <section class="home">
                <h1>Trama de Honkai Star Rail</h1>
                <p>Contenido sobre la trama del juego...</p>
            </section>
        </body>
        </html>
    `);
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🎮 Servidor Honkai Star Rail funcionando en: http://localhost:${PORT}`);
    console.log(`📁 Ruta del proyecto: ${__dirname}`);
});