⚙️ Setup Instructions
1)Clone the Repository
git clone https://github.com/<your-username>/favourite-backend.git
cd favourite-backend

2)Install Dependencies
npm install

3)Run with Local MySQL

Install MySQL

Start the MySQL service.

4)Create a database:

CREATE DATABASE favoritesdb;


5)Update .env with your credentials:

DATABASE_URL="mysql://root:yourpassword@localhost:3306/favoritesdb"
PORT=4000

Environment Variables

Create a .env file in the root:

DATABASE_URL="mysql://root:root@localhost:3306/favoritesdb"
PORT=4000

6)Database Setup

Run Prisma commands:

npx prisma generate
npx prisma migrate dev --name init


7)Seed initial data (2 movies + 2 TV shows):

npm run seed

8)Run the Server

Start the development server:

nodemon src/app.js
