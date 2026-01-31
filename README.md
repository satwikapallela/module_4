This is a backend application for managing customers and their orders. It is built using Node.js and Express.js, with Supabase (PostgreSQL) as the database.
It supports full CRUD operations for both customers and orders, with relational database design and proper error handling.
Features

Customer Management

Create, read, update, and delete customers

Validates unique email addresses

Order Management

Create, read, update, and delete orders

Each order is linked to a customer

Supports cascade delete (deleting a customer deletes their orders)

Error Handling

Returns clear error messages for invalid operations

Handles foreign key constraints properly