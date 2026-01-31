require('dotenv').config()
const express = require('express')

const customerRoutes = require('./routes/customerRoutes')
const orderRoutes = require('./routes/orderRoutes')

const app = express()

app.use(express.json()) 

app.use(customerRoutes)
app.use(orderRoutes)

app.listen(process.env.PORT, () => {
  console.log("Server running")
})
