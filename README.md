# 🚀 Audit Engine API

<div align="center">

![NestJS](https://img.shields.io/badge/NestJS-11.0-E0234E?logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-22-339933?logo=node.js&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker&logoColor=white)

**A robust, production-ready REST API for auditing logs and action tracking with comprehensive documentation, CI/CD, and Docker support**

[Features](#-features) • [Quick Start](#-quick-start) • [API Documentation](#-api-documentation) • [Deployment](#-deployment) • [Contributing](#-contributing)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Quick Start](#-quick-start)
- [API Documentation](#-api-documentation)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Project Structure](#-project-structure)
- [Contributing](#-contributing)
- [License](#-license)

## 🎯 Overview

Audit Engine API is a comprehensive microservice built with NestJS that provides powerful auditing capabilities for tracking and logging user actions, system events, and data changes. Designed with production best practices, it features comprehensive documentation, automated testing, CI/CD pipelines, and Docker containerization.

### Key Highlights

- ✅ **Production-Ready**: Error handling, logging, health checks, and monitoring
- ✅ **Well-Documented**: Comprehensive API docs, deployment guides, and architecture diagrams
- ✅ **Fully Tested**: Unit tests, integration tests, and E2E tests with coverage reports
- ✅ **Dockerized**: Complete Docker Compose setup with database
- ✅ **CI/CD Enabled**: Automated testing and deployment pipelines
- ✅ **Scalable Architecture**: Modular design with clean separation of concerns

## ✨ Features

### Core Functionality

- **Audit Logging**
  - Track user actions (CREATE, UPDATE, DELETE operations)
  - Record actor information (who performed the action)
  - Capture resource changes (before/after values)
  - Store-scoped and branch-scoped audit trails
  - Bilingual support (screen/section names in English and Arabic)

- **Queued Processing**
  - Asynchronous audit log processing via Redis queues
  - Non-blocking API responses for better performance
  - Background workers for reliable log persistence
  - Job tracking with unique job IDs

- **Flexible Querying**
  - Query by actor (user/system)
  - Filter by resource type and ID
  - Search by action type
  - Filter by screen and section
  - Full-text search across audit logs
  - Pagination support
  - Date range filtering

### Technical Features

- 🔒 **Security**: Parameterized queries, input validation, environment-based configuration
- 📊 **Logging**: Structured logging with Winston and optional Graylog integration
- 🔍 **Tracing**: Request tracing with trace ID interceptor
- 🏥 **Health Checks**: Application and database health monitoring
- 🐳 **Containerization**: Docker and Docker Compose support
- 🧪 **Testing**: Comprehensive test suite with Jest
- 📝 **Documentation**: Swagger/OpenAPI ready, comprehensive guides

## 🛠️ Tech Stack

- **Framework**: [NestJS](https://nestjs.com/) 11.x
- **Language**: [TypeScript](https://www.typescriptlang.org/) 5.7
- **Database**: MySQL 8.0+ / ClickHouse compatible
- **Logging**: [Winston](https://github.com/winstonjs/winston) with Graylog support
- **Validation**: class-validator, class-transformer
- **Testing**: [Jest](https://jestjs.io/)
- **Containerization**: Docker & Docker Compose
- **Process Management**: PM2

## 🏗️ Architecture

```mermaid
graph TB
    Client[Client Applications] -->|HTTP/REST| API[NestJS API Gateway]
    API --> Audit[Audit Module]
    
    Audit --> AuditService[Audit Service]
    Audit --> QueueService[Queue Service]
    
    AuditService --> DB[(Database<br/>MySQL/ClickHouse)]
    QueueService --> Redis[Redis Queue]
    Redis --> Processor[Audit Processor]
    Processor --> DB
    
    API --> Logger[Winston Logger]
    Logger --> Graylog[Graylog<br/>Optional]
    Logger --> Console[Console<br/>Development]
    
    API --> Trace[Trace ID Interceptor]
    Trace --> Logger
    
    style API fill:#e1f5ff
    style DB fill:#fff4e1
    style Logger fill:#f0f0f0
```

## 🚀 Quick Start

### Prerequisites

- Node.js 22.x or higher
- Docker and Docker Compose (for containerized deployment)
- MySQL 8.0+ or ClickHouse (for database)

### Using Docker Compose (Recommended)

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/audit-engine.git
cd audit-engine

# Create environment file
cp .env.example .env
# Edit .env with your configuration

# Start services
docker compose up -d

# The API will be available at http://localhost:3000
```

### Local Development

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database credentials

# Start development server
npm run start:dev

# Run tests
npm run test
npm run test:e2e
npm run test:cov
```

## 📚 API Documentation

### Base URL
```
http://localhost:3000
```

### Health Endpoints

#### Health Check
```http
GET /health
```

**Response:**
```json
{
  "status": "ok"
}
```

### Audit Logs Endpoints

#### Create Audit Log
```http
POST /audit/logs
Content-Type: application/json

{
  "actor_id": "user-123",
  "actor_type": "USER",
  "actor_name": "John Doe",
  "resource_type": "product",
  "resource_id": "prod-456",
  "store_id": "store-789",
  "branch_ids": ["branch-1", "branch-2"],
  "action": "UPDATE",
  "old_values": {
    "price": 100,
    "stock": 50
  },
  "new_values": {
    "price": 120,
    "stock": 45
  },
  "metadata": {
    "ip_address": "192.168.1.1",
    "user_agent": "Mozilla/5.0"
  },
  "screen": "Product Management",
  "screen_ar": "إدارة المنتجات",
  "section": "Inventory",
  "section_ar": "المخزون"
}
```

**Response:**
```json
{
  "message": "Audit log queued for processing",
  "jobId": "12345"
}
```

#### Query Audit Logs
```http
GET /audit/logs?store_id=store-789&start_date=2024-01-01T00:00:00Z&end_date=2024-12-31T23:59:59Z&page=1&limit=10
```

**Optional Query Parameters:**
- `actor_id` - Filter by actor who performed the action
- `actor_type` - Filter by actor type (e.g., USER, SYSTEM)
- `actor_name` - Filter by actor name
- `resource_type` - Filter by resource type (e.g., product, order)
- `resource_id` - Filter by specific resource ID
- `branch_ids` - Filter by branch IDs
- `action` - Filter by action type (e.g., CREATE, UPDATE, DELETE)
- `screen` - Filter by screen/page name
- `section` - Filter by section name
- `search` - Full-text search across audit logs
- `page` - Page number (default: 1)
- `limit` - Results per page (default: 10)

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "actor_id": "user-123",
      "actor_type": "USER",
      "actor_name": "John Doe",
      "resource_type": "product",
      "resource_id": "prod-456",
      "store_id": "store-789",
      "branch_ids": ["branch-1"],
      "action": "UPDATE",
      "old_values": {...},
      "new_values": {...},
      "metadata": {...},
      "screen": "Product Management",
      "section": "Inventory",
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  ],
  "total": 100,
  "page": 1,
  "limit": 10
}
```

> 📖 **Full API Documentation**: See [API Examples](api-examples/README.md) for complete request/response examples and Postman collection.

## 🧪 Testing

```bash
# Unit tests
npm run test

# Watch mode
npm run test:watch

# Coverage report
npm run test:cov

# E2E tests
npm run test:e2e

# Debug tests
npm run test:debug
```

### Test Coverage

The project includes comprehensive test coverage:
- Unit tests for all services
- Integration tests for repositories
- E2E tests for API endpoints
- Utility function tests

## 🐳 Deployment

### Docker Deployment

```bash
# Start all services
docker compose up -d

# View logs
docker compose logs -f app

# Stop services
docker compose down
```

### Cloud Deployment

The project supports deployment on multiple platforms:

- **AWS**: ECS, Elastic Beanstalk, Lambda
- **Google Cloud**: Cloud Run, GKE
- **Azure**: Container Instances, App Service
- **Heroku**: Container registry
- **DigitalOcean**: App Platform, Droplets

📖 **Detailed guides**: See [DEPLOYMENT.md](DEPLOYMENT.md) for platform-specific instructions.

## 📁 Project Structure

```
audit-engine/
├── src/
│   ├── app.module.ts        # Main application module
│   ├── main.ts              # Application entry point
│   ├── worker.ts            # Queue worker entry point
│   ├── common/              # Shared utilities, DTOs, interceptors
│   │   ├── config/          # Logger configuration
│   │   ├── interceptors/    # Trace ID interceptor
│   │   └── services/        # Trace context service
│   ├── health/              # Health check controller
│   ├── logger/              # Winston logging module
│   └── modules/
│       ├── audit/           # Audit logs module
│       │   ├── controllers/ # API controllers
│       │   ├── services/    # Audit service
│       │   └── dto/         # Data transfer objects
│       ├── database/        # Database module
│       │   └── entities/    # TypeORM entities
│       └── queue/           # Queue module
│           ├── services/    # Queue service
│           └── processors/  # Audit log processor
├── test/                    # E2E tests
├── api-examples/            # API examples and Postman collection
├── docs/                    # Additional documentation
├── scripts/                 # Database initialization scripts
├── docker-compose.yml       # Docker Compose configuration
├── Dockerfile              # Docker image definition
└── package.json            # Dependencies and scripts
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

📖 **See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.**

## 📊 Database Schema

The application uses the following main table:

**`audit_logs`** - Core audit log entries
- `id` (uuid) - Primary key
- `actor_id` - Who performed the action
- `actor_type` - Type of actor (USER, SYSTEM, etc.)
- `actor_name` - Name of the actor
- `resource_type` - Type of resource affected
- `resource_id` - ID of the affected resource
- `store_id` - Store identifier
- `branch_ids` - Associated branches (JSON array)
- `action` - Action performed (CREATE, UPDATE, DELETE, etc.)
- `old_values` - Previous state (JSON)
- `new_values` - New state (JSON)
- `metadata` - Additional context (JSON)
- `screen` - UI screen name
- `screen_ar` - UI screen name (Arabic)
- `section` - UI section name
- `section_ar` - UI section name (Arabic)
- `created_at` - Timestamp

**Indexes:**
- `(store_id, created_at)` - Fast queries by store and time
- `(store_id, actor_id, created_at)` - Fast actor-based queries
- `(store_id, resource_type, resource_id, created_at)` - Fast resource-based queries

## 🔒 Security

- All database queries use parameterized statements to prevent SQL injection
- Input validation using class-validator DTOs
- Environment variables for sensitive configuration
- CORS enabled (configure appropriately for production)
- Structured error handling without exposing internal details

📖 **See [SECURITY.md](SECURITY.md) for security best practices.**

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [NestJS](https://nestjs.com/) - Progressive Node.js framework
- [Winston](https://github.com/winstonjs/winston) - Logging library
- [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript
- All contributors and the open-source community

---

<div align="center">

**Built with ❤️ using NestJS**

[⭐ Star this repo](https://github.com/YOUR_USERNAME/audit-engine) • [🐛 Report Bug](https://github.com/YOUR_USERNAME/audit-engine/issues) • [💡 Request Feature](https://github.com/YOUR_USERNAME/audit-engine/issues)

</div>
