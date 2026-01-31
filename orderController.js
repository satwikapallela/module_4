const supabase = require('../supabase')

exports.createOrder = async (req, res) => {
  const { product_name, quantity, price, customerId } = req.body

  const { data: customer } = await supabase
    .from('customers')
    .select('*')
    .eq('id', customerId)

  if (customer.length === 0) {
    return res.status(404).json({ error: "Customer not found" })
  }

  const { data, error } = await supabase
    .from('orders')
    .insert([{ 
      product_name, 
      quantity, 
      price, 
      customer_id: customerId 
    }])

  if (error) {
    return res.status(400).json({ error: error.message })
  }

  res.status(201).json(data)
}

exports.getOrders = async (req, res) => {
  const { customerId } = req.params

  const { data } = await supabase
    .from('orders')
    .select('*')
    .eq('customer_id', customerId)

  res.json(data)
}

exports.updateOrder = async (req, res) => {
  const { orderId } = req.params

  const { data, error } = await supabase
    .from('orders')
    .update(req.body)
    .eq('id', orderId)

  if (error) {
    return res.status(400).json({ error: error.message })
  }

  res.json(data)
}

exports.deleteOrder = async (req, res) => {
  const { orderId } = req.params

  await supabase
    .from('orders')
    .delete()
    .eq('id', orderId)

  res.json({ message: "Order deleted" })
}
