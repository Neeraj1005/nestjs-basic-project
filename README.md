# NestJS Authentication & CRUD API

A complete NestJS application with JWT authentication, MySQL database integration, and CRUD operations for users and products.

## Features

- 🔐 JWT Authentication (Login/Register)
- 👥 User Management (CRUD)
- 📦 Product Management (CRUD)
- 🗄️ MySQL Database Integration
- 📚 Swagger API Documentation
- ✅ Input Validation
- 🔒 Route Protection
- 🏗️ TypeORM Integration

## Prerequisites

- Node.js (v16 or higher)
- MySQL Server
- npm or yarn

## Installation

1. Clone the repository
```bash
git clone <repository-url>
cd nestjs-auth-crud-project
```

2. Install dependencies
```bash
npm install
```

3. Configure environment variables
```bash
cp .env.example .env
```
Edit `.env` file with your database credentials.

4. Create MySQL database
```sql
CREATE DATABASE nestjs_db;
```

5. Start the application
```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

## API Documentation

Once the application is running, visit:
- Swagger UI: http://localhost:3000/api
- Application: http://localhost:3000

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/profile` - Get user profile (protected)

### Users
- `GET /users` - Get all users (protected)
- `GET /users/:id` - Get user by ID (protected)
- `POST /users` - Create user (protected)
- `PATCH /users/:id` - Update user (protected)
- `DELETE /users/:id` - Delete user (protected)

### Products
- `GET /products` - Get all products (protected)
- `GET /products?my=true` - Get user's products (protected)
- `GET /products/:id` - Get product by ID (protected)
- `GET /products/category/:category` - Get products by category (protected)
- `POST /products` - Create product (protected)
- `PATCH /products/:id` - Update product (protected)
- `DELETE /products/:id` - Delete product (protected)

## Usage Example

1. Register a new user:
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "name": "John Doe",
    "password": "password123"
  }'
```

2. Login:
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

3. Create a product (use token from login):
```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "iPhone 15",
    "description": "Latest iPhone",
    "price": 999.99,
    "category": "Electronics",
    "stock": 50
  }'
```

## Project Structure

```
src/
├── auth/                 # Authentication module
│   ├── dto/             # Data transfer objects
│   ├── guards/          # Auth guards
│   ├── strategies/      # Passport strategies
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
├── users/               # Users module
│   ├── dto/
│   ├── entities/
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── products/            # Products module
│   ├── dto/
│   ├── entities/
│   ├── products.controller.ts
│   ├── products.service.ts
│   └── products.module.ts
├── app.module.ts        # Root module
└── main.ts             # Application entry point
```

## Scripts

```bash
# Development
npm run start:dev        # Start with hot reload
npm run start:debug      # Start in debug mode

# Production
npm run build           # Build the application
npm run start:prod      # Start production server

# Testing
npm run test            # Run unit tests
npm run test:e2e        # Run e2e tests
npm run test:cov        # Run tests with coverage

# Code Quality
npm run lint            # Run ESLint
npm run format          # Format code with Prettier
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_HOST` | MySQL host | localhost |
| `DB_PORT` | MySQL port | 3306 |
| `DB_USERNAME` | MySQL username | root |
| `DB_PASSWORD` | MySQL password | - |
| `DB_NAME` | Database name | nestjs_db |
| `JWT_SECRET` | JWT secret key | - |
| `NODE_ENV` | Environment | development |
| `PORT` | Application port | 3000 |

## License

This project is licensed under the MIT License.