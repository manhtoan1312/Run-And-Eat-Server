# Run And Eat - Backend API

A robust and scalable fitness tracking backend built with NestJS, providing comprehensive APIs for workout logging, nutritional tracking, and fitness goal management.

## 🚀 Tech Stack

- **Framework**: [NestJS](https://nestjs.com/) (Node.js)
- **Database**: [PostgreSQL](https://www.postgresql.org/)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Authentication**: JWT (JSON Web Token) with Refresh Token flow
- **Validation**: Class-validator & Class-transformer
- **Language**: TypeScript

## ✨ Key Features

- **Authentication**: Secure Login, Registration, and automated Token Refresh.
- **Fitness Tracking**: CRUD operations for Running Logs with calorie and pace calculation.
- **Nutrition Tracking**: CRUD operations for Meal Logs with daily calorie aggregation.
- **Goal Management**: Personalized fitness targets (Weight, Calories, Running distance).
- **Dashboard**: Real-time aggregation of daily/weekly statistics and progress.
- **History**: Unified activity history with daily grouping and performance summaries.

## 🛠️ Installation & Setup

### 1. Prerequisite
- Node.js (v18+)
- PostgreSQL installed and running

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/runandeat"
JWT_SECRET="your_very_secret_key"
```

### 4. Database Migration
```bash
npx prisma migrate dev --name init
```

### 5. Running the Application
```bash
# development
npm run start

# watch mode
npm run start:dev

# production mode
npm run start:prod
```

## 📂 Project Structure

- `src/auth`: Authentication logic, JWT strategy, and guards.
- `src/running-log`: Management of workout data.
- `src/meal-log`: Management of nutritional data.
- `src/goal`: User-specific fitness targets.
- `src/dashboard`: Data aggregation for the home screen.
- `src/history`: Unified activity logs API.
- `src/prisma`: Database service and configuration.

## 🔒 Security
- Password hashing using `bcrypt`.
- JWT-based authorization for all protected routes.
- Ownership verification for all personal data.
