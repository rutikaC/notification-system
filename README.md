# Notification-System

A backend notification system built with **Node.js, TypeScript, Express, PostgreSQL, Redis, and BullMQ**. It processes events and delivers notifications through multiple channels, including Email, SMS, Push, and In-App notifications.

## Features

- **Event Management:** Accepts and processes notification events through REST APIs.
- **Multi-Channel Notifications:** Supports Email, SMS, Push, and In-App notifications.
- **Background Processing:** Uses BullMQ and Redis to process notification jobs asynchronously.
- **Event-Driven Architecture:** Uses an event queue and worker-based processing.
- **Outbox Pattern:** Stores events in PostgreSQL before dispatching them to background queues.
- **Notification Preferences:** Supports user-specific channel preferences.
- **Real-Time Notifications:** Uses Socket.IO for in-app notifications.
- **Email Integration:** Sends emails using Nodemailer and SMTP.
- **SMS Integration:** Uses Twilio for SMS delivery.
- **Push Notifications:** Integrates Firebase Cloud Messaging.
- **Validation:** Uses Zod for request validation.
- **Docker Support:** Runs the backend in a production-oriented Docker container.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| TypeScript | Type-safe development |
| Express.js | REST API |
| PostgreSQL | Persistent data storage |
| Redis | Queue and job management |
| BullMQ | Background job processing |
| Socket.IO | Real-time communication |
| Nodemailer | Email notifications |
| Twilio | SMS notifications |
| Firebase Admin SDK | Push notifications |
| Zod | Request validation |
| Docker | Containerization |

## Architecture

```text
                 Client / Application
                         |
                         v
                    Express API
                         |
                         v
                  Event Validation
                         |
                         v
                    PostgreSQL
                  /             \
              Events         Outbox Events
                                |
                                v
                         Outbox Dispatcher
                                |
                                v
                          Redis / BullMQ
                                |
                                v
                           Event Worker
                                |
                         User Preferences
                                |
              +-----------------+-----------------+
              |                 |                 |
          Email Queue       SMS Queue         Push Queue
              |                 |                 |
          Email Worker      SMS Worker       Push Worker
              |                 |                 |
          Nodemailer          Twilio        Firebase FCM

                         In-App Queue
                              |
                         In-App Worker
                              |
                           Socket.IO
                              |
                         Connected Users
```

## Project Structure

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
    ├── package-lock.json
    └── tsconfig.json
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js 22 or later
- npm
- PostgreSQL
- Redis
- Docker Desktop (for Docker deployment)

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

TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number

FIREBASE_SERVICE_ACCOUNT_PATH=./src/config/firebase-services-account.json
```

Add your Firebase service-account JSON file locally at the configured path. Never commit this file or your credentials to GitHub.

### 4. Run the Development Server

```bash
npm run dev
```

### 5. Build and Run in Production Mode

```bash
npm run build
npm start
```

## Docker Deployment

The backend can be built and run using Docker Compose.

### 1. Configure Environment Variables

Create the `server/.env` file with your database, Redis, SMTP, Twilio, and other required configuration.

For the current Docker Compose setup, PostgreSQL and Redis run in separate containers. The backend connects to them using `host.docker.internal`.

### 2. Build and Start the Container

Run inside the `server` directory:

```bash
docker compose up -d --build
```

### 3. Check Running Containers

```bash
docker ps
```

### 4. View Backend Logs

```bash
docker logs notification-system
```

### 5. Stop the Backend

```bash
docker compose down
```

## API Health Check

Once the backend is running, visit:

```text
http://localhost:5001
```

Expected response:

```json
{
  "success": true,
  "message": "Server is runing..."
}
```


## Author

**Rutika Chavhan**

GitHub: [rutikaC](https://github.com/rutikaC)

Project Repository: [Notification-System](https://github.com/rutikaC/notification-system)
