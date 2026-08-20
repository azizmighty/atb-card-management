# ATB Card Management - Laravel Backend

Backend API for ATB Tunisia Internal Credit Card Management System.

## Setup Instructions

### Prerequisites
- PHP 8.2 or higher
- Composer
- MySQL 8.0+
- Node.js (for frontend)

### Installation

1. **Install dependencies:**
```bash
cd backend
composer install
```

2. **Configure environment:**
```bash
cp .env.example .env
```

Edit `.env` file with your database credentials:
```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=atb_card_management
DB_USERNAME=root
DB_PASSWORD=your_password
```

3. **Generate application key:**
```bash
php artisan key:generate
```

4. **Create the database:**
```bash
# Fresh install (WARNING: drops and recreates every table)
mysql -u root -p < schema.sql

# Database already created with an older version of schema.sql?
# This one only adds the missing columns/tables and keeps your data:
mysql -u root -p atb_card_management < schema_upgrade.sql
```

In phpMyAdmin: select the `atb_card_management` database, then Import > choose
`schema_upgrade.sql` (or `schema.sql` for a clean install).

5. **Start the development server:**
```bash
php artisan serve
```

The API will be available at `http://localhost:8000`, which is the URL the
frontend calls. Override it with `VITE_API_BASE_URL` in `frontend/.env` if you
serve the API elsewhere.

### Nothing is saved in phpMyAdmin?

The frontend now shows the exact backend error in the form instead of failing
silently. The usual causes are:
- `php artisan serve` is not running (the form reports "Impossible de joindre le serveur").
- The database still misses columns the API writes to -> run `schema_upgrade.sql`.
- `roles`/`agencies` are empty -> a user or client cannot reference them; both
  schema files seed them.

## API Endpoints

### Authentication
- `POST /api/login` - User login
- `POST /api/logout` - User logout (requires auth)
- `GET /api/user` - Get current user (requires auth)

### Agencies
- `GET /api/agencies` - List all agencies
- `POST /api/agencies` - Create agency
- `GET /api/agencies/{id}` - Get agency details
- `PUT /api/agencies/{id}` - Update agency
- `DELETE /api/agencies/{id}` - Delete agency

### Users
- `GET /api/users` - List all users
- `POST /api/users` - Create user
- `GET /api/users/{id}` - Get user details
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

### Cabinets
- `GET /api/cabinets` - List all cabinets
- `POST /api/cabinets` - Create cabinet
- `GET /api/cabinets/{id}` - Get cabinet details
- `PUT /api/cabinets/{id}` - Update cabinet
- `DELETE /api/cabinets/{id}` - Delete cabinet

### Drawers
- `GET /api/drawers` - List all drawers
- `POST /api/drawers` - Create drawer
- `GET /api/drawers/{id}` - Get drawer details
- `PUT /api/drawers/{id}` - Update drawer
- `DELETE /api/drawers/{id}` - Delete drawer

### Cards
- `GET /api/cards` - List all cards
- `POST /api/cards` - Create card
- `GET /api/cards/{id}` - Get card details
- `PUT /api/cards/{id}` - Update card
- `DELETE /api/cards/{id}` - Delete card
- `POST /api/cards/{id}/move` - Move card to new location
- `POST /api/cards/{id}/status` - Update card status

### Clients
- `GET /api/clients` - List all clients
- `POST /api/clients` - Create client
- `GET /api/clients/{id}` - Get client details
- `PUT /api/clients/{id}` - Update client
- `DELETE /api/clients/{id}` - Delete client

### Accounts
- `GET /api/accounts` - List all accounts
- `POST /api/accounts` - Create account
- `GET /api/accounts/{id}` - Get account details
- `PUT /api/accounts/{id}` - Update account
- `DELETE /api/accounts/{id}` - Delete account

### Movements
- `GET /api/movements` - List all movements
- `GET /api/movements/{id}` - Get movement details

### Audit Logs
- `GET /api/audit-logs` - List audit logs (with filters)

### Notifications
- `GET /api/notifications` - List user notifications
- `POST /api/notifications/{id}/read` - Mark notification as read

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer {token}
```

## Database Schema

The database schema is defined in `schema.sql` and includes:
- roles
- agencies
- users
- cabinets
- drawers
- clients
- accounts
- cards
- movements
- audit_logs
- notifications
