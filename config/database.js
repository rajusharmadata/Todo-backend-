const mongoose = require('mongoose')
require('dotenv').config()

const dbconnect = async () => {
  if (!process.env.DATABASE_URL) {
    console.log('DATABASE_URL is not set, skipping database connection')
    return
  }
  if (mongoose.connection.readyState !== 0) return
  try {
    await mongoose.connect(process.env.DATABASE_URL)
    console.log('mongoose is succesfully connected ...')
  } catch (error) {
    // Log instead of exiting so /health keeps responding on serverless.
    console.log('mongoose is not connected because any error occer', error.message)
  }
}

module.exports = dbconnect
