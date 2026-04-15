const express = require('express')
const mysql = require('mysql2')
const mqtt = require('mqtt')
const fs = require('fs')

const app = express()

const db = mysql.createConnection({
  host: 'database-1.ciz6s4a0gwps.us-east-1.rds.amazonaws.com',
  user: 'admin',
  password: 'Senha123',
  database: 'mysql'
})

db.connect(err => {
  if (err) {
    console.log('Erro ao conectar:', err)
  } else {
    console.log('Conectado ao banco!')
  }
})

const client = mqtt.connect({
  host: 'arsa9n4ap4jsq-ats.iot.us-east-1.amazonaws.com',
  port: 8883,
  protocol: 'mqtts',
  key: fs.readFileSync('private.key'),
  cert: fs.readFileSync('certificate.pem'),
  ca: fs.readFileSync('AmazonRootCA1.pem')
})

client.on('connect', () => {
  console.log('Conectado ao MQTT!')
  client.subscribe('sensor/dados')
})

client.on('message', (topic, message) => {
  console.log('Mensagem recebida:', message.toString())
})


client.on('error', (error) => {
  console.log('Erro MQTT:', error)
})


app.get('/', (req, res) => {
  res.send('EC2 + RDS + MQTT funcionando 🚀')
})

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000')
})
