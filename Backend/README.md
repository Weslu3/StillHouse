# Stillhouse Equipment Rental API - Transaction Module

This repository contains the backend logic for managing camera equipment rentals, specifically focusing on the database normalization between transactions and rental items.

## Key Features
* **Custom 13-Character Transaction IDs**: Instead of standard auto-incrementing integers, this system generates a case-sensitive alphanumeric ID (e.g., `A1b2C3d4E5f6G`) for every new rental session.
* **Dual-Table Normalization**: A single API call handles data insertion into both the `transactions` (header) and `transaction_items` (line items) tables.
* **Automated Cost Calculation**: The backend automatically fetches the `unit_cost` from the equipment table and calculates the `total_cost` based on the rental duration.
* **Dashboard Summary**: A unified `GET` endpoint that performs a 4-way SQL JOIN to display customer names and equipment models in a single view.
* **Log-in and Sign-up**
* **Audit Trail**:Automated Audit trail for whoever has the account signed in.

## Needs to Be changed
* **SQL QUERIES**: Some sql quiries needs to be changed based on sa front end

## Testing with Postman
1. Run the server: `npm run dev`.
2. sign up if there is no user already in `http://localhost:3000/api/auth/signup`
3. log in `http://localhost:3000/api/auth/login`
4. Get token from postman result
2. Use `POST /api/transactions/add` to create a new rental but first add the bearer token in the auth tab in postman.
3. Use `GET /api/transactions/summary` to view the dashboard data.
