const qrcode = require('qrcode-terminal');
const { Client, MessageMedia } = require('whatsapp-web.js');
const path = require('path');
const fs = require('fs');

// Configuração do Cliente com suporte para Servidores (Render/Linux)
const client = new Client({
    puppeteer: {
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
    }
});

let currentMenu = 'principal';
let aguardandoConfirmacao = false;

// Configuração inicial
client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
    console.log('🔍 Escaneie o QR Code com seu WhatsApp');
});

client.on('ready', () => {
    console.log('✅ Bot conectado!');
});

client.initialize();

// Função para delay
const delay = ms => new Promise(res => setTimeout(res, ms));

// Menu Principal
const menuPrincipal = `
*🌟 Olá!
Sou Karolina, assistente virtual da Izabel Perfumaria, em que posso lhe ajudar?
escolha uma das opções abaixo!* 🌸

*📌 MENU PRINCIPAL*1️⃣ - ℹ️ Como funcionamos
2️⃣ - 🛍️ Diversidade de produtos
3️⃣ - 🤗 Seja bem-vinda(o)
4️⃣ - 💳 Como adquirir seu produto
5️⃣ - ❓ Você tem outras perguntas?
6️⃣ - 🎉 *PROMOÇÕES ESPECIAIS!*
7️⃣ - 👩‍💼 Falar com atendente

_Digite *0* para voltar ao menu principal_`;

// Menu de Promoções
const menuPromocoes = `
*🛍️ PROMOÇÕES DISPONÍVEIS* 🎁

1️⃣ - Kit Presente Lily (2 itens Boticário)
2️⃣ - Kit Presente Her Code (3 itens) Her Code Boticário
3️⃣ - Kit Lily Eau De Parf 30ml e Cr Acet Desod 250g Lily (Boticário)
4️⃣ - Kit Presente L eau de Lily 2 itens Lily Boticário

0️⃣ - Voltar ao menu principal`;

// Respostas para cada opção
const respostasMenuPrincipal = {
    '1': `*ℹ️ COMO FUNCIONAMOS*:\n\n• Atendimento personalizado\n• Produtos de alta qualidade\n• Entrega em todo Brasil\n• Pagamento seguro\n\n💖 Volte sempre!\n\n_Digite *0* para voltar_`,
    '2': `*🛍️ DIVERSIDADE DE PRODUTOS*:\n\n• Perfumes diversas fragrãncias\n• Cremes hidratantes\n• Maquiagens profissionais\n• Kits presentes\n\n✨ Qualidade garantida!\n\n_Digite *0* para voltar_`,
    '3': `*🤗 SEJA BEM-VINDA(O)*:\n\nObrigada por escolher a Izabel Perfumaria!\n\n❤️ Aqui você encontra:\n• Atendimento especial\n• Produtos selecionados\n• Promoções exclusivas\n\n_Digite *0* para voltar_`,
    '4': `*💳 COMO ADQUIRIR*:\n\n1️⃣ WhatsApp: (33) 98447-6776\n2️⃣ Endereço: Rua da Conceiçao 160, Coqueiro, Manhuaçu MG\n3️⃣ Site: \nwww.izabelperfumaria.com.br\n\n💐 Estamos à disposição!\n\n_Digite *0* para voltar_`,
    '5': `*❓ OUTRAS DÚVIDAS*:\n\nFale conosco:\n📞 (33) 98447-6776\n🕒 9h às 18h (seg a sex)\n📧 Email: izabelperfumaria1961@gmail.com\n\n_Digite *0* para voltar_`,
    '7': `👩‍💼 *FALAR COM ATENDENTE*\n\nDeseja conversar com um atendente humano?\n\nDigite *SIM* para confirmar ou *NÃO* para cancelar.`
};

// Evento principal
client.on('message', async msg => {
    const texto = msg.body.trim();
    const chat = await msg.getChat();

    try {
        // Fluxo do atendente
        if (aguardandoConfirmacao) {
            if (texto.toLowerCase() === 'sim') {
                await chat.sendStateTyping();
                await delay(1000);
                await client.sendMessage(msg.from, '🔍 Conectando você com um atendente...');
                await delay(3000);
                await client.sendMessage(msg.from, '📞 Ligação iniciada para: (33) 98447-6776\n\nDesculpe no momento nao podemos atender você. deixe sua mensagem aqui neste WhatsApp.\n\nAguarde, você será atendido em breve!');
            } else {
                await client.sendMessage(msg.from, '❌ Solicitação cancelada. Digite *0* para voltar ao menu.');
            }
            aguardandoConfirmacao = false;
            return;
        }

        // Opção 0 - Voltar ao menu principal
        if (texto === '0') {
            currentMenu = 'principal';
            await chat.sendStateTyping();
            await delay(800);
            await client.sendMessage(msg.from, menuPrincipal);
            return;
        }

        // Opção 6 - Menu de promoções
        if (texto === '6') {
            currentMenu = 'promocoes';
            await chat.sendStateTyping();
            await delay(800);
            await client.sendMessage(msg.from, menuPromocoes);
            return;
        }

        // Opção 7 - Falar com atendente
        if (texto === '7') {
            aguardandoConfirmacao = true;
            await chat.sendStateTyping();
            await delay(800);
            await client.sendMessage(msg.from, respostasMenuPrincipal['7']);
            return;
        }

        // Processar opções baseado no menu atual
        if (currentMenu === 'principal' && respostasMenuPrincipal[texto]) {
            await chat.sendStateTyping();
            await delay(800);
            await client.sendMessage(msg.from, respostasMenuPrincipal[texto]);
            return;
        }

        // Processar promoções
        if (currentMenu === 'promocoes' && ['1','2','3','4'].includes(texto)) {
            await chat.sendStateTyping();
            await delay(800);
            
            const pdfPath = path.join(__dirname, `promocao${texto}.pdf`);
            
            if (fs.existsSync(pdfPath)) {
                const media = await MessageMedia.fromFilePath(pdfPath);
                await client.sendMessage(msg.from, media, {
                    caption: `📢 *Promoção ${texto}* - Confira esta oferta!`
                });
            } else {
                await client.sendMessage(msg.from, `⚠️ Arquivo "promocao${texto}.pdf" não encontrado na pasta do bot.`);
            }
            
            await delay(500);
            await client.sendMessage(msg.from, "Digite *0* para voltar ao menu.");
            return;
        }

        // Mensagem inicial
        if (msg.from.endsWith('@c.us')) {
            currentMenu = 'principal';
            await chat.sendStateTyping();
            await delay(800);
            
            let nome = 'cliente';
            
            try {
                const contact = await msg.getContact();
                nome = contact.pushname || 'cliente';
            } catch (e) {
                console.warn('⚠️ Falha ao obter nome do contato, usando nome padrão: cliente');
            }

            await client.sendMessage(msg.from, menuPrincipal.replace("Olá!", `Olá ${nome.split(" ")[0]}!`));
        }

    } catch (error) {
        console.error('Erro:', error);
        await client.sendMessage(msg.from, '⚠️ Ocorreu um erro. Por favor, tente novamente mais tarde.');
    }
});

console.log('🔄 Iniciando bot... Aguarde a leitura do QR Code...');