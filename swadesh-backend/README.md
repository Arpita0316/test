# Swadesh Backend API

Node.js + Express + MongoDB Atlas backend for the Swadesh food delivery app.

## Setup

### 1. Install dependencies
```
cd swadesh-backend
npm install
```

### 2. Configure environment
```
cp .env.example .env
```
Fill in your MongoDB Atlas URI, JWT secret, and port.

### 3. Seed the database
```
node src/seed.js
```

### 4. Start the server
```
npm run dev   # development
npm start     # production
```

Server runs at http://localhost:5000
