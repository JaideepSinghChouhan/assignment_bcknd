# Architecture & Scalability Note

This document briefly outlines scaling strategies to ensure the system handles increased load and additional features robustly.

## Current Setup
This app uses a monolithic Node.js/Express backend connecting to a SQLite database by default (using Sequelize ORM). 
The architecture is structured horizontally so that shifting from a monolithic strategy to microservices, and from SQLite to Postgres, requires minimal changes.

## Horizontal Scalability Strategies

### 1. Database Scaling (Replacing SQLite with Postgres/MongoDB)
As the data volume grows, the single-file SQLite database will become a bottleneck.
- **Migration**: Change the Sequelize `dialect` in `database.js` to `postgres` and supply a `DATABASE_URL`.
- **Read Replicas**: Separate reading mechanisms (e.g., fetching a task) from writing operations by passing read-queries to read-replica database instances.

### 2. Introducing Caching (Redis)
To speed up redundant reads across tasks and session authentications, Redis can be introduced.
- **Session Parsing**: Instead of storing invalidated tokens locally (or not managing state for JWT), we can implement token blacklisting using Redis in the auth middleware.
- **Data Caching**: Wrapping the `Task.findAll()` calls in a caching layer that expires whenever a task changes status.

### 3. Move to Microservices & Docker
Currently, Auth and Task services live together.
- **Decoupling**: The backend can be containerized using `Docker` and separated into two deployed entities: `auth-service` and `task-service`. Both will use an API gateway to map `/auth` vs `/tasks` paths.
- **Load Balancing**: Deploying the Docker containers using orchestration tools like Kubernetes or simpler PAAS solutions behind a round-robin load balancer (e.g., NGINX).

### 4. Code Modularity
Controllers, Models, and Routes are distinct. If a new entity (e.g. `Notes` or `Products`) is added, creating `routes/notes.js`, `controllers/notes.js`, and mapping them onto `server.js` maintains the separation of concerns perfectly.
