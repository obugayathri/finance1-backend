# Finance Data Processing Backend

## Overview
This is a simple backend system for managing financial records with role-based access control.

## Features
- Add financial records (income/expense)
- View all records
- Dashboard summary (total income, expense, balance)
- Role-based access (Admin / Viewer)
- Input validation

## Tech Stack
- Node.js
- Express.js

## API Endpoints

### 1. Create Record
POST /record

Body:
{
  "amount": 5000,
  "type": "income",
  "category": "salary"
}

### 2. Get Records
GET /records

### 3. Dashboard Summary
GET /dashboard

## Role Access
- Admin: Can create records
- Viewer: Can only view data

## How to Run
1. Install dependencies:
   npm install

2. Run server:
   node app.js

3. Server runs at:
   http://localhost:5000