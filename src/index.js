const express = require ('express')

const path = require ('node:path')
const router = require('./routes')

const app = express()

//CONFIGS DO EJS

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

//CONFIGS DO EJS

//CONFIGS DE ARQUS ESTÁTICOS

app.use(express.static('public'))

//CONFIGS DE ARQUS ESTÁTICOS

//CONFIGS PARA LER DADOS DA REQUISIÇÃO

app.use(express.urlencoded({ extended: true }))

//CONFIGS PARA LER DADOS DA REQUISIÇÃO


//ROTAS DA APLICAÇÃO

app.use(router)

//ROTAS DA APLICAÇÃO









const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Servidor iniciado!\nRodando em http://localhost:${PORT}`))
