npm install express mysql2 dotenv jsonwebtoken bcryptjs sem


https://github.com/pitanivarshini06-sudo/chatbot-app

USE chatbot_db;
CREATE TABLE users (
   id INT PRIMARY KEY AUTO_INCREMENT,
   username VARCHAR(100) UNIQUE,
   password VARCHAR(255)
);

CREATE TABLE chats (
   id INT PRIMARY KEY AUTO_INCREMENT,
   user_message TEXT,
   bot_reply TEXT,
   user_id INT,
   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
   FOREIGN KEY (user_id) REFERENCES users(id)
);


JWT (JSON Web Token) is a method to securely send user data between client and server.

 After login:

Server creates a token
Client stores it
Client sends token in every request
Server verifies token → allows access
