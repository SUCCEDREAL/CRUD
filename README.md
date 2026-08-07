# Product CRUD API

A RESTful Product Management API built with **Node.js**, **Express.js**, and **MongoDB**. This API allows users to perform complete CRUD (Create, Read, Update, Delete) operations on products.

---

# Overview

The Product CRUD API provides endpoints for managing products in a MongoDB database. It supports:

- Create a new product
- Retrieve all products
- Retrieve a product by ID
- Update a product
- Delete a product

This project follows the MVC (Model-View-Controller) architecture and uses Mongoose for database interactions.

---

# 🚀 Features

- ✅ Create Product
- ✅ Get All Products
- ✅ Get Product by ID
- ✅ Update Product
- ✅ Delete Product
- ✅ MongoDB Integration

---

# 🛠️ Technologies Used

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Nodemon

---

# 📁 Project Structure

```text
productAss/
│
├── Controllers/
│   └── productController.js
|
├── Middlewares/
|
├── Model/
│   └── productModel.js
│
├── Routes/
│   └── productRoutes.js
│
├── Config/
│
├── .env
├── app.js
├── package.json
└── README.md
```

---

# ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/SUCCEDREAL/CRUD
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000

DATABASE_URL=mongodb+srv://productApi:productApi1@cluster0.s4ur7c1.mongodb.net/?appName=productNew
```

---

### 4. Start the Server

Development Mode

```bash
npm run dev
```

Production

```bash
npm start
```

Server will run on

```text
http://localhost:5000
```

---

# 📦 Product Model

Each product contains the following fields:

| Field       | Type    | Required |
| ----------- | ------- | -------- |
| productName | String  | ✅       |
| price       | Number  | ✅       |
| category    | String  | ✅       |
| stock       | Number  | ✅       |
| description | String  | ✅       |
| isActive    | Boolean | ✅       |

---

# 📡 API Endpoints

## 1. Create Product

**POST**

```http
/api/products
```

### Request Body

```json
{
  "productName": "Wireless Mouse",
  "price": 2500,
  "category": "Electronics",
  "stock": 30,
  "description": "Rechargeable wireless mouse",
  "imageUrl": "https://example.com/mouse.jpg",
  "isActive": true
}
```

### Success Response

```json
{
  "message": "Product created successfully",
  "data": {
    "_id": "...",
    "productName": "Wireless Mouse",
    "price": 2500,
    "category": "Electronics",
    "stock": 30,
    "description": "Rechargeable wireless mouse",
    "imageUrl": "https://example.com/mouse.jpg",
    "isActive": true
  }
}
```

---

## 2. Get All Products

**GET**

```http
/api/products
```

### Success Response

```json
{
  "message": "Product retrieved successfully",
  "data": [
    {
      "_id": "...",
      "productName": "Wireless Mouse"
    }
  ]
}
```

---

## 3. Get Product by ID

**GET**

```http
/api/products/:id
```

### Success Response

```json
{
  "message": "Product retrieved successfully",
  "data": {
    "_id": "...",
    "productName": "Wireless Mouse"
  }
}
```

---

## 4. Update Product

**PUT**

```http
/api/products/:id
```

### Request Body

```json
{
  "price": 3000,
  "stock": 40
}
```

### Success Response

```json
{
  "message": "Product updated successfully",
  "data": {
    "_id": "...",
    "price": 3000,
    "stock": 40
  }
}
```

---

# ❌ Error Responses

### Validation Error

```json
{
  "message": "All fields are required"
}
```

### Product Not Found

```json
{
  "message": "Product not found"
}
```

### Internal Server Error

```json
{
  "message": "Error creating product",
  "error": "Detailed error message"
}
```

---

# 🧪 Testing

You can test the API using:

- Postman

---

# 👨‍💻 Author

**Your Name**

GitHub: https://github.com/SUCCEDREAL

---

# 📄 License

This project is for learning purposes.
