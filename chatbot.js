const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const express = require('express'); // Adicionado para o Render não dar erro

const app = express();
const port = process.env.PORT || 3000;

// --- PARTE 1: SERVIDOR PARA O RENDER ---
// Isso mantém o serviço vivo e informa ao Render que o bot está ok
app.get('/', (req, res) => {
  res.send('Chatbot Izabel Perfumaria Online!');
});

app.listen(port, () => {
  console.log(`Servidor de monitoramento rodando na porta ${port}`);
});

// --- PARTE 2: CONFIGURAÇÃO DO BOT ---
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        // Argumentos cruciais para rodar em servidores Linux (Render)
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--no-first-run',
            '--no-zygote',
            '--single-process',
            '--disable-gpu'
        ],
    }
});

client.on('qr', (qr) => {
    // O QR Code aparecerá nos Logs do Render
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Bot da Izabel Perfumaria está pronto e conectado!');
});

// --- SEU CÓDIGO DE MENSAGENS ABAIXO ---
// (Não alterei sua lógica, apenas a estrutura de inicialização)
client.on('message', async msg => {
    if (msg.body.toLowerCase() === 'oi') {
        await msg.reply('Olá! Bem-vinda à Izabel Perfumaria. Como posso ajudar?');
    }
    // Continue com seus comandos aqui...
});

client.initialize();