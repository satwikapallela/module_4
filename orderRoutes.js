const express = require('express')
const { createOrder, getOrders, updateOrder, deleteOrder } = require('../controllers/orderController')
const { validateOrder } = require('../validations/orderValidation')

const router = express.Router()

router.post('/add-order', validateOrder, createOrder)
router.get('/get-my-orders/:customerId', getOrders)
router.put('/update-order/:orderId', updateOrder)
router.delete('/delete-order/:orderId', deleteOrder)

module.exports = router


