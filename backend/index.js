//puxa o http/https
const express = require('express')
const cors = require('cors')

const app = express()

//ele vai pedir um json para o html
app.use(express.json())

//certifica a credencial do usuario
app.use(cors({credentials: true, origin: 'http://localhost:3000'}))

app.use(express.static('public'))

app.listen(5000)