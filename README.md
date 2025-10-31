# 🚀 Microservices Architecture Project

A modern microservices application built with Node.js and Express, featuring an API Gateway pattern and independent service architecture.

## 📋 Table of Contents

- [Architecture Overview](#architecture-overview)
- [Services](#services)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Development Guidelines](#development-guidelines)

## 🏗️ Architecture Overview

This application follows a microservices architecture pattern with:

- **API Gateway**: Central entry point for all client requests
- **User Service**: Manages user data and operations
- **Order Service**: Handles order management and processing
- **Independent Databases**: Each service manages its own data

```
┌─────────────────┐    ┌────────────────┐
│                 │    │                │
│   Frontend/     │────│  API Gateway   │
│   Client Apps   │    │  (Port 5002)   │
│                 │    │                │
└─────────────────┘    └────────┬───────┘
                                │
                 ┌──────────────┼───────────────┐
                 │              │               │
         ┌───────▼─────┐  ┌─────▼───────┐ ┌─────▼──────┐
         │             │  │             │ │            │
         │User Service │  │Order Service│ │Future      │
         │             │  │             │ │Services... │
         │             │  │             │ │            │
         └─────────────┘  └─────────────┘ └────────────┘
```

## 🛠️ Services

### API Gateway

- **Purpose**: Routes requests to appropriate microservices
- **Features**:
  - Request routing and load balancing
  - CORS handling
  - Centralized authentication (future)
  - Rate limiting (future)

### User Service

- **Purpose**: User management and authentication
- **Features**:
  - User CRUD operations
  - User data storage (JSON-based for demo)
  - CORS-protected endpoints

### Order Service

- **Purpose**: Order processing and management
- **Features**:
  - Order CRUD operations
  - Order history tracking
  - Integration with User Service

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (v18 or higher)
- **pnpm** (recommended) or npm
- **Git**

### Installing pnpm

```bash
npm install -g pnpm
```

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd microservices
```

### 2. Install Dependencies for All Services

```bash
# Install dependencies for all services at once
pnpm install:all

# Or install manually for each service
cd api_gateway && pnpm install && cd ..
cd user_service && pnpm install && cd ..
cd order_service && pnpm install && cd ..
```

## 🏃‍♂️ Running the Application

### Option 1: Start All Services at Once

```bash
# Start all services in parallel
pnpm start:all
```

### Option 2: Start Services Individually

```bash
# Terminal 1 - API Gateway
pnpm start:api_gateway

# Terminal 2 - User Service
pnpm start:user_service

# Terminal 3 - Order Service
pnpm start:order_service
```

## 📚 API Documentation

### API Gateway Endpoints

#### Users

- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID

### Direct Service Access (for development)

#### User Service

- `GET http://localhost:5050/users` - Get all users
- `GET http://localhost:5050/users/:id` - Get user by ID

#### Order Service

- `GET http://localhost:5051/orders` - Get all orders
- `GET http://localhost:5051/orders/:id` - Get order by ID

## 📁 Project Structure

```
microservices/
├── api_gateway/
│   ├── index.js              # Gateway server
│   ├── routes/
│   │   └── index.js          # Gateway routes
│   └── package.json
├── user_service/
│   ├── index.js              # User service server
│   ├── routes/
│   │   └── index.js          # User routes
│   ├── jsonData/
│   │   └── users.json        # User data
│   └── package.json
├── order_service/
│   ├── index.js              # Order service server
│   ├── routes/
│   │   └── index.js          # Order routes
│   ├── jsonData/
│   │   └── orders.json       # Order data
│   └── package.json
├── docker-compose.yml        # Docker configuration
├── package.json              # Root package.json with scripts
└── README.md
```

## 🐳 Docker Support

A `docker-compose.yml` file is included for containerized deployment:

```bash
# Build and run with Docker
docker-compose up --build

# Run in background
docker-compose up -d
```
