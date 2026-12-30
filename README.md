# ReturnIt – Lost & Found Platform

ReturnIt is a lost-and-found and ownership verification platform designed to help users report lost or found items, discover possible matches, and manage ownership claims.

This repository contains the backend API and frontend application.

## Project Structure

```text
ReturnIt-Web-Version/
├── src/                  # NestJS backend source code
├── test/                 # Backend tests
├── screenshots/          # Backend screenshots
└── frontend/             # Next.js frontend application
    ├── app/
    │   ├── components/
    │   ├── schemas/
    │   ├── forgot-password/
    │   ├── login/
    │   ├── signup/
    │   └── page.tsx
    └── public/
```

## Technologies Used

### Backend
- NestJS
- Node.js
- MongoDB
- Mongoose
- bcryptjs
- class-validator
- class-transformer

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- React Hook Form
- class-validator
- class-transformer

## Backend – Sprint 1

Implemented features:
- User registration with DTO validation
- Password hashing using bcryptjs
- Duplicate email rejection
- Passwords excluded from API responses

### Run the Backend

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the repository root with:

```env
MONGO_URI=your_mongodb_connection_string
PORT=your_port
```

3. Start the development server:

```bash
npm run start:dev
```

### Backend Endpoint

**User Registration**

`POST /api/v1/users/register`

Example request body:

```json
{
  "name": "Your Name",
  "email": "your@email.com",
  "password": "yourpassword"
}
```

## Frontend – Next.js

Implemented pages:
- Home page
- User registration page
- User login page
- Forgot password page

### Frontend Features

- Reusable authentication layout and form components
- Form state management using React Hook Form
- Form validation using class-validator
- Email and password validation
- Password visibility controls
- Validation error messages
- Success alerts after successful form validation

The frontend currently demonstrates form validation and successful submission feedback. Backend integration is not yet implemented.

### Run the Frontend

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

To create a production build:

```bash
npm run build
```

## Screenshots

### Backend

![Postman](screenshots/postman.png)

![Database](screenshots/database.png)
