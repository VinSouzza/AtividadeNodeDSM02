const express = require("express")
const app = express()
const port = 3000

//Criação da rota raiz
app.get('/', (req, res) => {
    console.log("Rota Raiz")
    res.send("<br><h1>Olá</h2>" +
            "<br><h2>Rota Raiz Encontrada!</h2>" +
            "<br><h2>Bem-Vindo ao Servidor Express</h2>")

})

app.get('/sobre', (req, res) => {
    console.log("Rota com informações sobre o projeto")
    res.send("<br><h1>Olá!</h1>" +
            "<br><h2>Meu projeto é sobre o modelo de carro M3 F80 da BMW. Abaixo segue um pouco da história do modelo.</h2>" +
            "<br><p'>O BMW M3 F80 foi lançado em 2014, trazendo motor 6 cilindros em </p>" +
            "<p>linha turbo, câmbio manual ou automático, e uma combinação perfeita</p>" +
            "<p>entre performance e conforto. Foi o M3 mais potente da linha F até</p>" +
            "<p>seu encerramento em 2020</p>")

})

app.get('/visao', (req, res) => {
    console.log("Rota com informações sobre a visão do site")
    res.send("<br><h1>Olá!</h2>" +
            "<br><h2>Visão sobre o projeto: </h2>" +
            "<br><p>Meu objetivo com esse projeto foi criar uma landing page moderna e dinâmica que represente a identidade esportiva e sofisticada do modelo.</p>") 
})

app.get('/valores', (req, res) => {
    console.log("Rota com informções sobre os valores do projeto")
    res.send("<br><h1>Olá!</h2>" +
            "<br><h2>Nessa rota venho falar sobre os valores que tentei atingir com esse projeto</h2>" +
            "<br><p>Meu objetivo foi demonstrar habilidades em HTML e CSS, aplicando design moderno e funcional.</p>")

})

app.get('/missao', (req, res) => {
    console.log("Rota com informções sobre a missão do projeto")
    res.send("<br><h1>Olá!</h2>" +
            "<br><h2>Nessa rota venho falar sobre a missão do projeto</h2>" +
            "<br><p>Meu objetivo foi levar informação e conhecimento sobre um modelo de carro esportivo que gosto e acho interessante.</p>")
})

app.get('/contato', (req, res) => {
    console.log("Rota com informções de contato do desenvolvedor do projeto")
    res.send("<br><h1>Olá!</h2>" +
            "<br><h2>Nessa rota venho informar o contato do desenvolvedor do projeto</h2>" +
            "<br><p>E-mail: vinicius.souza.oliveira123@gmail.com</p>" +
            "<br><p>Telefone: (11) 99999-9999</p>")
})

app.get('/equipe', (req, res) => {
    console.log("Rota com informções sobre a equipe de desenvolvimento do projeto")
    res.send("<br><h1>Olá!</h2>" +
            "<br><h2>Nessa rota venho com as informações sobre a equipe de desenvolvedores do projeto</h2>" +
            "<br><h3>Nota: esse projeto do site da BMW foi feito de forma individual porém, abaixo segue as informações da equipe que faço parte e que desenvolve outros projetos na Fatec</h3>" +
            "<br><p>A equipe é formada por: Carolina Junia Moreira, Matheus Eduardo Silva Oliveira e Vinicius Souza de Oliveira(eu)</p>" +
            "<br><p>O principal projeto finalizado da equipe foi o Projeto Integrador do priemiro semestre da Fatec, onde foi desenvolvido o site AstroKids e atualmente a equipe esta planejando seu proximo projeto integrador.</p>")
})


//instanciar o servidor
try {
    app.listen(port, () => {
        console.log("Servidor Rodado na porta:",port)
    })

} catch (error) {
    console.log("Ocorreu um ERRO ao inicializar o Servidor Web" + error)
}

app.use((req, res) => {
    res.status(404).sendFile(__dirname + "/erro404.html");
});