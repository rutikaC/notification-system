# 🔔 Notification-System

A multi-channel notification backend built with **Node.js, TypeScript, Express.js, PostgreSQL, Redis, and BullMQ**. It enables applications to send notifications through Email, SMS, Push, and In-App channels.

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-22-green?logo=node.js" />
  <img src="https://img.shields.io/badge/TypeScript-5-blue?logo=typescript" />
  <img src="https://img.shields.io/badge/Express.js-Backend-black?logo=express" />
  <img src="https://img.shields.io/badge/PostgreSQL-Database-blue?logo=postgresql" />
  <img src="https://img.shields.io/badge/Redis-Queue-red?logo=redis" />
  <img src="https://img.shields.io/badge/Docker-Containerized-blue?logo=docker" />
</p>

## ✨ Features

- 📩 **Email Notifications** – Send emails using Nodemailer and SMTP.
- 📱 **SMS Notifications** – Deliver SMS using Twilio.
- 🔔 **Push Notifications** – Send push notifications using Firebase Cloud Messaging.
- 💬 **In-App Notifications** – Real-time notifications using Socket.IO.
- ⚙️ **Background Jobs** – Process notifications asynchronously using BullMQ and Redis.
- 👤 **User Preferences** – Manage notification preferences for different channels.
- 📦 **Event Management** – Accept, validate, and process application events.
- 🗄️ **Database Integration** – Store events and notification records in PostgreSQL.
- 🐳 **Docker Support** – Containerized backend deployment.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| TypeScript | Backend development |
| Express.js | REST API |
| PostgreSQL | Database |
| Redis | Queue management |
| BullMQ | Background job processing |
| Socket.IO | Real-time communication |
| Nodemailer | Email delivery |
| Twilio | SMS delivery |
| Firebase Admin SDK | Push notifications |
| Zod | Request validation |
| Docker | Containerization |

## 🏗️ System Architecture

```text
             Client Application
                     |
                     v
                Express API
                     |
                     v
              Event Validation
                     |
                     v
                PostgreSQL
                     |
                     v
             Outbox Dispatcher
                     |
                     v
               Redis + BullMQ
                     |
                     v
                Event Worker
                     |
                     v
             User Preferences
                     |
          +----------+----------+
          |          |          |
          v          v          v
       Email       SMS        Push
       Queue      Queue       Queue
          |          |          |
          v          v          v
       Email       SMS       Push
       Worker     Worker     Worker
          |          |          |
          v          v          v
     Nodemailer   Twilio    Firebase

                     |
                     v
                In-App Queue
                     |
                     v
                In-App Worker
                     |
                     v
                  Socket.IO
```

## 📁 Project Structure

```text
notification-system/
│
└── server/
    ├── src/
    │   ├── config/
    │   ├── controllers/
    │   ├── database/
    │   ├── middlewares/
    │   ├── queues/
    │   ├── routes/
    │   ├── services/
    │   ├── templates/
    │   ├── validators/
    │   ├── workers/
    │   └── server.ts
    │
    ├── .dockerignore
    ├── Dockerfile
    ├── docker-compose.yml
    ├── package.json
    └── tsconfig.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 22+
- npm
- PostgreSQL
- Redis
- Docker Desktop (for containerized deployment)

### 1. Clone the Repository

```bash
git clone https://github.com/rutikaC/notification-system.git

cd notification-system/server
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5001

DB_HOST=127.0.0.1
DB_PORT=5432
DB_NAME=notification_db
DB_USER=your_database_user
DB_PASSWORD=your_database_password

REDIS_HOST=127.0.0.1
REDIS_PORT=6379

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email
SMTP_PASS=your_email_app_password

TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=your_phone_number

FIREBASE_SERVICE_ACCOUNT_PATH=./src/config/firebase-services-account.json
```

Add your Firebase service-account JSON file locally at the configured path. Never commit credentials or service-account files to GitHub.

### 4. Start Development Server

```bash
npm run dev
```

### 5. Build and Start Production Server

```bash
npm run build
npm start
```

## 🐳 Docker Deployment

The backend supports Docker-based deployment using Docker Compose.

### Build and Start

Run inside the `server` directory:

```bash
docker compose up -d --build
```

### Check Running Containers

```bash
docker ps
```

### View Backend Logs

```bash
docker logs notification-system
```

### Stop Backend

```bash
docker compose down
```

## 🔍 API Health Check

Once the backend is running, access:

```text
http://localhost:5001
```

**Expected Response:**

```json
{
  "success": true,
  "message": "Server is runing..."
}
```

## 👩‍💻 Author

**Rutika Chavhan**

- GitHub: [@rutikaC](https://github.com/rutikaC)
- Project: [Notification-System](https://github.com/rutikaC/notification-system)
