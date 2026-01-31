const supabase = require('../supabase')

exports.registerCustomer = async (req, res) => {
  const { full_name, email, phone } = req.body

  if (!full_name || !email || !phone) {
    return res.status(400).json({ error: "All fields are required" })
  }


  const { data: oldCustomer, error } = await supabase
    .from('customers')
    .select('*')
    .eq('email', email)

  if (error) return res.status(500).json({ error: error.message })

  if (oldCustomer && oldCustomer.length > 0) {
    return res.status(409).json({ error: "Email already exists" })
  }

 
  const { data, error: insertError } = await supabase
    .from('customers')
    .insert([{ full_name, email, phone }])
    .select('*')  

  if (insertError) return res.status(400).json({ error: insertError.message })

  res.status(201).json(data)
}
