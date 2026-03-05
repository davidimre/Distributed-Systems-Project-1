# ⚡ Energy Management System (Microservices)

### 🚀 Overview
This project is a distributed software system designed to manage smart energy metering devices and user accounts. It is built using a **Microservices Architecture**, where functional modules are decoupled, containerized, and orchestrated through a central API Gateway.

The system allows Administrators to manage the grid infrastructure (devices and users) while ensuring secure access for Clients to monitor their assigned smart devices.

### 🏗️ Architecture
The solution is composed of three independent microservices and a frontend, all deployed via **Docker**:

1.  **User Management Service:** Handles CRUD operations for user accounts and role management (Admin/Client).
2.  **Device Management Service:** Manages smart metering device data and their association with specific users.
3.  **Authentication Service:** A dedicated security service that issues **JWT (JSON Web Tokens)** to validate user identity and secure API endpoints.
4.  **Reverse Proxy / API Gateway (Traefik):** The single entry point for the system. It routes incoming HTTP requests to the appropriate microservice and enforces security policies.

### 🔐 Key Features
* **Role-Based Access Control (RBAC):**
    * **Admin:** Full access to create/edit/delete users and devices, and map devices to users.
    * **Client:** Restricted access to view only their own assigned energy devices.
* **Secure Communication:** Request-Reply pattern using RESTful APIs protected by JWT authentication.
* **Containerization:** The entire stack (Frontend, Backend services, Databases, Proxy) is defined in `docker-compose` for one-click deployment.

### 🛠️ Tech Stack
* **Backend:** Java Spring Boot (REST API)
* **Frontend:** Angular (TypeScript)
* **Database:** PostgreSQL / MySQL (One DB per microservice)
* **DevOps:** Docker, Docker Compose
* **Routing:** Traefik (Reverse Proxy)

