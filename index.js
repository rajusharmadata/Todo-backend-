const express = require('express')
const app = express()
// load the env files using dotenv.config()
require('dotenv').config()
const PORT = process.env.PORT || 8080

// middleware to parse json request body
app.use(express.json())

// health check (does not need the database)
app.get('/health', (req, res) => {
  res.status(200).json({ success: true, status: 'ok' })
})

// import routes Todo Api
const todoRotes = require('./routes/todos')
// mount the todo Api routes
app.use('/api/v1', todoRotes)

// default route
app.get('/', (req, res) => {
  res.send('Hello Every are you ready to the Husstel')
})

// connect the Db
const dbConnection = require('./config/database')
dbConnection()

// On Vercel the exported app is used as a serverless function;
// locally (node index.js) we listen on PORT.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log('app is listen on the the port number ', PORT)
  })
}

module.exports = app
