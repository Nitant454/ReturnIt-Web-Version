# ReturnIt Backend

NestJS + MongoDB (Mongoose) backend for ReturnIt, a lost-and-found and ownership verification platform.

## Sprint 1
- User registration with validation (class-validator DTOs)
- Passwords hashed with bcryptjs
- Duplicate emails rejected
- Passwords never returned in responses

## Run
1. `npm install`
2. Create `.env` with `MONGO_URI` and `PORT`
3. `npm run start:dev`

## Endpoint
`POST /api/v1/users/register`

Body: `{ "name": "...", "email": "...", "password": "..." }`

## Screenshots
![Postman](screenshots/postman.png)
![Database](screenshots/database.png)