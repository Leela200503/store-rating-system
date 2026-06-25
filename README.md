# Store Rating System

A full-stack web application that allows users to submit ratings for stores registered on the platform. The system supports three user roles with distinct functionalities: System Administrator, Store Owner, and Normal User.

## Tech Stack
- **Frontend:** React.js (Vite, TypeScript, React Router, Context API)
- **Backend:** Node.js, Express.js
- **Database:** MySQL, Prisma ORM
- **Styling:** Custom CSS (Vanilla)

## Features
- **Role-Based Access Control:** Separate dashboards and routing for Admin, Owner, and Users.
- **Admin Dashboard:** Manage users, assign store owners, and view system-wide stats.
- **Store Owner Dashboard:** Monitor average ratings and view customer feedback.
- **Normal User Dashboard:** Browse available stores and dynamically submit or modify 1-5 star ratings.
- **Security:** JWT authentication, robust `bcrypt` password hashing, and strict regex input validations.

## Prerequisites
- Node.js (v18+)
- MySQL Database running locally

## Local Setup

### 1. Database Configuration
1. Open MySQL and ensure your local server is running.
2. The project will automatically create a database named `store_rating`.
3. Open `backend/.env` and verify your database credentials:
   ```env
   DATABASE_URL="mysql://root:Leela@2005@localhost:3306/store_rating"
   JWT_SECRET="supersecretjwtkey_do_not_use_in_prod_123"
   PORT=5000
   ```

### 2. Backend Setup
Navigate to the `backend` directory:
```bash
cd backend
npm install
```

Push the database schema and seed the initial Admin user:
```bash
npx prisma db push
npx prisma generate
npx ts-node prisma/seed.ts
```

Start the backend development server:
```bash
npx ts-node-dev src/server.ts
```

### 3. Frontend Setup
Open a new terminal and navigate to the `frontend` directory:
```bash
cd frontend
npm install
npm run dev
```

The application will be running at `http://localhost:5173`.

## Default Credentials
After running the backend seed script, you can log in to the System Administrator dashboard using:
- **Email:** `admin@system.com`
- **Password:** `Admin@123`

From the Admin Dashboard, you can create new Normal Users and Store Owners to test the full system.
