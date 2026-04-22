# Chatbot App – Backend API

A REST API backend for a chatbot application built with Node.js, Express, and MySQL.

---

## Tech Stack
- Node.js + Express
- MySQL2
- JWT (JSON Web Token)
- bcryptjs

---

## Project Structure
├── config/
│   └── db.js
├── controllers/
│   ├── userController.js
│   └── chatController.js
├── database/
│   └── schema.sql
├── middleware/
│   └── authMiddleware.js
├── models/
│   ├── userModel.js
│   └── messageModel.js
├── routes/
│   ├── userRoutes.js
│   └── chatRouters.js
├── utils/
│   └── generateToken.js
├── app.js
├── server.js
└── .env---

## Setup Instructions

### 1. Clone the repository
git clone https://github.com/pitanivarshini06-sudo/chatbot-app

### 2. Install dependencies
npm install

### 3. Configure environment variables
Create a .env file in the root directory:
PORT=5000
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=chatbot_db
JWT_SECRET=your_jwt_secret

### 4. Set up the database
mysql -u root -p < database/schema.sql

### 5. Run the server
node server.js

---

## API Endpoints

### Auth
| Method | Endpoint | Access |
|---|---|---|
| POST | /api/users/register | Public |
| POST | /api/users/login | Public |

### Chats
| Method | Endpoint | Access |
|---|---|---|
| POST | /api/chats | Protected |
| GET | /api/chats | Protected |
| GET | /api/chats/:id | Protected |
| PUT | /api/chats/:id | Protected |
| DELETE | /api/chats/:id | Protected |

Protected routes require a JWT token in the Authorization header:
Authorization: Bearer <your_token>