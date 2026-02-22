# Nurse Load Management - Backend

Node.js + Express + MySQL backend for nurse load management system.

## Setup
1. Install dependencies: `npm install`
2. Configure `.env` file with MySQL credentials
3. Run `database.sql` in MySQL to create database
4. Start server: `npm start`

## API Endpoints
- `/api/nurses` - Nurse management
- `/api/patients` - Patient management
- `/api/shifts` - Shift scheduling
- `/api/workload` - Workload optimization
- `/api/analytics` - Dashboard analytics

## Environment Variables
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=nurse_load_management
```
