// leitor de qr code
const qrcode = require('qrcode-terminal');
const { Client, Buttons, List, MessageMedia } = require('whatsapp-web.js'); // Mudança Buttons
const client = new Client();
// serviço de leitura do qr code
client.on('qr', qr => {
    qrcode.generate(qr, {small: true});
});
// apos isso ele diz que foi tudo certo
client.on('ready', () => {
    console.log('Tudo certo! WhatsApp conectado.');
});
// E inicializa tudo 
client.initialize();

const delay = ms => new Promise(res => setTimeout(res, ms)); // Função que usamos para criar o delay entre uma ação e outra

// Funil

client.on('message', async msg => {

    if (msg.body.match(/(menu|Menu|Izabel|izabel|dia|Ei|ei|tarde|noite|oi|Oi|Olá|olá|ola|Ola|Boa noite|boa noite|Bom dia|bom dia|Boa tarde|boa tarde|ajuda|Ajuda)/i) && msg.from.endsWith('@c.us')) {

        const chat = await msg.getChat();

        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        const contact = await msg.getContact(); //Pegando o contato
        const name = contact.pushname; //Pegando o nome do contato
        await client.sendMessage(msg.from,'Olá! '+ name.split(" ")[0] + ' Ola meu nome é Karolina, sou a assistente virtual da Loja Virtual Izabel Perfumaria. Como posso ajudá-la(o) hoje? Por favor, digite uma das opções abaixo:\n\n1 - Como funcionamos\n2 - Diversidade de produtos\n3 - Seja bem vinda(o)\n4 - Como adquirir seu produto\n5 - Você tem outras perguntas?'); //Primeira mensagem de texto
         
        
    }




    if (msg.body !== null && msg.body === '1' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();


        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Nossa loja esta aberta 24 horas e 7 dias por semana, para melhor atende-la(o).\n\nEstamos aguardando sua visita.\n\nNossa loja esta repleta de produtos de marcas famosas, como Boticário, Eudora, Natura, Avon, Herbalife\n\nAlém disso, temos condições de pagamentos facilitados, e entrega rapida via correios');

        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'COMO FUNCIONAMOS?\nÉ muito simples.\n\n1º Passo\nFaça a escolha de seu produto, adicione ao carrinho de compras.\n\n2º Passo\nAbra o carrinho e preencha os dados solicitados para seguir com o fechamento da compra de seu(s) produtos.\n\n3º Passo\nFeche sua compra como desejar por Pix, Cartão de crédito e ate mesmo no boleto bancario.');

        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Aqui esta o link de nossa loja: https://www.izabelperfumaria.com.br');


    }

    if (msg.body !== null && msg.body === '2' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();


        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, '*Temos uma diversidade de produtos com valores atraentes que irão agradar você:* Produtos com preços abaixo da tabela do mercado atual.\n\n*Temos promoções especiais para o dia das Mães, voce nao pode perder!.\n\n*Corra logo e visite nossa loja\n\n*Estamos aguardando por sua visita');

        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Veja nossa loja neste link: https://www.izabelperfumaria.com.br');
    }

    if (msg.body !== null && msg.body === '3' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();


        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Nos da Izabel Perfumaria ficaremos felizes com sua visita.\n\nTemos um atendimento de excelência, 24Hr por dia.\n\nDeixe sua mensagem aqui nos entraremos em contato com você!');
        
        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Acesse a Loja izabel Perfumaria: https://www.izabelperfumaria.com.br');

    }

    if (msg.body !== null && msg.body === '4' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Você pode adquirir aquele perfume, ou creme que tanto lhe agrada com um precinho que caberá em seu bolso.\n\nApós a comprovação da compra estaremos lhe enviando o seu pedido o quanto antes. ');


        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Compre em nossa Loja: https://www.izabelperfumaria.com.br');


    }

    if (msg.body !== null && msg.body === '5' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Se você tiver outras dúvidas ou precisar de mais informações, por favor, fale aqui nesse whatsapp ou visite nossa loja: https://wwww.izabelperfumaria.com.br');


    }








});