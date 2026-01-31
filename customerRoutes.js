const express = require('express')
const { registerCustomer } = require('../controllers/customerController')
const { validateCustomer } = require('../validations/customerValidation')

const router = express.Router()

router.post('/register-customer', validateCustomer, registerCustomer)

module.exports = router
