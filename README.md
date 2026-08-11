# Storefront Backend

## Setup

### 1. Install packages
npm install

### 2. Environment Variables
Create a .env file with:
POSTGRES_HOST=127.0.0.1
POSTGRES_DB=store
POSTGRES_TEST_DB=store_test
POSTGRES_USER=your_user
POSTGRES_PASSWORD=your_password
BCRYPT_PASSWORD=your_pepper
SALT_ROUNDS=10
TOKEN_SECRET=your_secret

Note: database.json also requires database credentials. 
Update it with the same user and password before running migrations.


### 3. Start Database
docker-compose up

### 4. Run Migrations
db-migrate up

### 5. Start Server
npm run watch

### 6. Run Tests
npm test

## Ports
- Backend: 3000
- Database: 5432

## Scripts

- `npm run watch` - Start the server in watch mode
- `npm test` - Run tests
- `npm run build` - Compile TypeScript