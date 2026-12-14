# Modern Banking Application

A full-stack banking management system built with **Spring Boot**, **PostgreSQL**, and a modern JavaScript **Frontend**, featuring Role-Based Access Control (RBAC), permission management, and stateless JWT authentication. Containerized with **Docker Compose** for single-command deployment.

---

## Architecture Overview

```text
+-------------------+       HTTP / REST (JSON + JWT)       +-----------------------+

|                   | -----------------------------------> |                       |
|     Frontend      |                                      |   Spring Boot API     |
|  (Nginx / :3000)  | <----------------------------------- |   (Java 17 / :8080)   |
|                   |                                      |                       |
+-------------------+                                      +-----------+-----------+
                                                                       |
                                                                 JDBC / JPA
                                                                       |
                                                                       v
                                                           +-----------------------+

                                                           |      PostgreSQL       |
                                                           |        (:5432)        |
                                                           +-----------------------+
```

---

## Tech Stack

- **Backend:** Java 17, Spring Boot 3, Spring Security (JWT), Spring Data JPA, Hibernate, Maven
- **Frontend:** JavaScript/TypeScript, Axios (with JWT request/response interceptors), Nginx
- **Database:** PostgreSQL 16 (with dedicated `usermanagement` schema)
- **DevOps:** Docker & Docker Compose

---

## Project Structure

```text
spring-boot-banking_app/
├── Backend/                        # Spring Boot REST API
│   ├── src/main/java/com/modern/banking/app/
│   │   ├── config/                 # Security & JWT filter configuration
│   │   ├── usermanagement/         # Users, Roles & Permissions modules
│   │   └── utils/                  # JWT utility helpers
│   ├── src/main/resources/
│   │   └── application.properties
│   ├── pom.xml
│   ├── Dockerfile
│   └── .dockerignore
├── Frontend/                       # Client-side web application
│   ├── src/
│   ├── package.json
│   ├── nginx.conf
│   ├── Dockerfile
│   ├── .dockerignore
│   └── .env.example
├── db-init/                        # PostgreSQL initialization scripts
│   └── init.sql                    # Creates 'usermanagement' schema on first run
├── docker-compose.yml              # Multi-container orchestration
├── .env.example                    # Environment variable template
├── .gitignore
└── README.md
```

---

## Prerequisites

- **Docker Desktop** (v20.10+) & **Docker Compose** (v2.0+) — *For containerized deployment*
- **Java JDK 17+**, **Node.js 18+**, and **PostgreSQL 16+** — *Only if running locally without Docker*

---

## Quick Start (Docker Compose)

> **Note:** Make sure ports `3000`, `8080`, and `5432` are free before starting (stop any local PostgreSQL or Spring Boot instance running on your machine).

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd spring-boot-banking_app
   ```

2. **Create your local `.env` file:**
   ```bash
   cp .env.example .env
   ```
   *(Optional)* Update `DB_PASSWORD` and `JWT_SECRET` in `.env` with your own secure values.

3. **Build and launch all services:**
   ```bash
   docker compose up --build -d
   ```

4. **Verify container health:**
   ```bash
   docker compose ps
   ```

5. **Access the application:**
   - **Frontend Web App:** [http://localhost:3000](http://localhost:3000)
   - **Backend REST API:** [http://localhost:8080](http://localhost:8080)
   - **PostgreSQL Database:** `localhost:5432`

6. **Stop the application:**
   ```bash
   docker compose down
   ```
   *(Run `docker compose down -v` if you want to remove the persistent database volume and reset all data.)*

---

## Local Development (Without Docker)

### 1. Database Setup
1. Start PostgreSQL locally on port `5432`.
2. Create the database and schema:
   ```sql
   CREATE DATABASE "banking-system";
   \(\c\) "banking-system";
   CREATE SCHEMA IF NOT EXISTS usermanagement;
   ```
   *(Hibernate is also configured with `create_namespaces=true` to create missing schemas automatically).*

### 2. Backend Setup
```bash
cd Backend
./mvnw spring-boot:run
```

### 3. Frontend Setup
```bash
cd Frontend
cp .env.example .env
npm install
npm run dev
```

---

## Environment Variables

| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `DB_NAME` | PostgreSQL database name | `banking-system` |
| `DB_USER` | PostgreSQL username | `postgres` |
| `DB_PASSWORD` | PostgreSQL password | `change_me_to_secure_password` |
| `JWT_SECRET` | Base64 secret key for signing JWT tokens | Generate via `openssl rand -base64 32` |
| `JWT_EXPIRATION` | Token validity duration in milliseconds | `86400000` (24 hours) |
| `CORS_ALLOWED_ORIGINS` | Allowed frontend origin(s) for CORS | `http://localhost:3000` |
| `VITE_API_BASE_URL` | Backend API base URL for the frontend | `http://localhost:8080` |
