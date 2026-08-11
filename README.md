# WEXA Developer Graph Explorer

A full-stack developer relationship explorer that uses a graph database to discover relationships between developers, skills, projects, and companies.

The application provides an interactive interface for exploring developer profiles and graph relationships, including project-to-skill traversal, developer recommendations, shared projects, and developer network connections.

## Overview

The WEXA Developer Graph Explorer demonstrates how graph-based data can be used to represent and explore relationships within a developer ecosystem.

Users can select a developer and dynamically explore:

* Developer profile information
* Technical skills
* Projects
* Companies
* Project-to-skill relationships
* Recommended developers
* Shared projects between developers
* Developer network relationships

The application uses a React frontend, an Express/Node.js backend, and CognoDB for graph-based data storage and traversal.

## Architecture

```text
┌─────────────────────────────┐
│       React + Vite          │
│         Frontend            │
└──────────────┬──────────────┘
               │
               │ REST API
               ▼
┌─────────────────────────────┐
│      Node.js + Express      │
│          Backend            │
└──────────────┬──────────────┘
               │
               │ Graph Queries
               ▼
┌─────────────────────────────┐
│          CognoDB            │
│       Graph Database        │
└─────────────────────────────┘
```

## Core Graph Model

The application models relationships between developers and other entities in the developer ecosystem.

```text
Developer
   │
   ├── has skills ────────> Skill
   │
   ├── worked on ─────────> Project
   │                            │
   │                            └── uses ─────> Skill
   │
   ├── worked at ─────────> Company
   │
   ├── recommended with ──> Developer
   │
   └── shares projects ───> Developer
```

This graph structure allows the application to perform relationship-based queries instead of relying only on flat records.

## Features

### Developer Profiles

Select a developer from the interface to view their profile and related graph data.

The application currently includes:

* Arjun Rao
* Bhavana Nagineni
* Michael Chen
* Priya Sharma
* Sarah Johnson

### Skills

Displays the technical skills associated with the selected developer.

Examples include:

* Java
* Spring Boot
* React
* JavaScript
* TypeScript
* Node.js
* MongoDB
* PostgreSQL
* AWS
* Docker
* Kubernetes
* Kafka
* GraphQL

### Projects

Displays projects associated with the selected developer.

### Companies

Displays companies associated with the selected developer.

### Project → Skill Traversal

The application can traverse from a developer to a project and then from the project to the skills used by that project.

Example:

```text
Developer
   ↓
Capital Markets Trading Platform
   ↓
Java
Kafka
Kubernetes
PostgreSQL
Spring Boot
```

This demonstrates graph traversal across multiple entity types.

### Developer Recommendations

The application identifies other developers who have relevant relationships based on the graph data.

### Shared Projects

The application identifies relationships between developers who have worked on common projects.

### Developer Network

The application displays relationships within the developer graph to provide a broader view of the connected developer ecosystem.

## Technology Stack

### Frontend

* React
* Vite
* JavaScript
* CSS
* Axios
* React Router

### Backend

* Node.js
* Express.js
* REST APIs
* CORS
* dotenv

### Database

* CognoDB
* Graph-based data modeling
* Graph traversal queries

### Development Tools

* npm
* Git
* GitHub
* Nodemon

## Project Structure

```text
WexaAssignment/
│
├── README.md
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
└── server/
    ├── config/
    │   └── database.js
    ├── controllers/
    │   └── graphController.js
    ├── queries/
    │   └── graphQueries.js
    ├── routes/
    │   └── graphRoutes.js
    ├── scripts/
    │   └── seed.js
    ├── services/
    │   └── graphService.js
    ├── server.js
    ├── package.json
    ├── package-lock.json
    └── .gitignore
```

## API Endpoints

The backend exposes graph-oriented REST endpoints for retrieving developer information and relationships.

### Developers

```text
GET /api/developers
```

Returns the available developers.

### Developer Profile

```text
GET /api/developers/:name
```

Returns information for a specific developer.

### Skills

```text
GET /api/developers/:name/skills
```

Returns skills associated with a developer.

### Projects

```text
GET /api/developers/:name/projects
```

Returns projects associated with a developer.

### Companies

```text
GET /api/developers/:name/companies
```

Returns companies associated with a developer.

### Project-Skill Traversal

```text
GET /api/developers/:name/project-skills
```

Traverses developer → project → skill relationships.

### Recommendations

```text
GET /api/developers/:name/recommendations
```

Returns recommended developers based on graph relationships.

### Shared Projects

```text
GET /api/developers/:name/shared-projects
```

Returns shared project relationships.

### Developer Network

```text
GET /api/developers/:name/network
```

Returns network relationships for the selected developer.

## Installation

### Prerequisites

Make sure the following are installed:

* Node.js
* npm
* Git
* Access to the configured CognoDB database

### Clone the Repository

```bash
git clone git@github.com:deepakcho-tech/WexaAssignment.git
cd WexaAssignment
```

## Backend Setup

Open a terminal and run:

```bash
cd server
npm install
npm run dev
```

The backend runs on:

```text
http://localhost:5001
```

The database connection is configured using environment variables.

Create:

```text
server/.env
```

and configure the required database connection and server settings.

Do not commit `.env` to GitHub.

## Frontend Setup

Open another terminal and run:

```bash
cd client
npm install
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

Open the application in a browser:

```text
http://localhost:5173
```

## Environment Variables

Database credentials and other environment-specific configuration should be stored in:

```text
server/.env
```

Example structure:

```text
MONGO_URI=<your-database-connection-string>
PORT=5001
```

Use your own database credentials when configuring the application locally.

**Never commit passwords, API keys, tokens, or other secrets to GitHub.**

## Running the Full Application

Start the backend:

```bash
cd ~/WexaAssignment/server
npm run dev
```

Start the frontend in another terminal:

```bash
cd ~/WexaAssignment/client
npm run dev
```

Then open:

```text
http://localhost:5173
```

The application flow is:

```text
React UI
   ↓
REST API
   ↓
Express Server
   ↓
Graph Service
   ↓
Graph Queries
   ↓
CognoDB
   ↓
Developer Graph Data
```

## Example Graph Exploration

Selecting a developer allows the application to dynamically explore relationships such as:

```text
Developer
   ↓
Projects
   ↓
Project Skills
```

and:

```text
Developer
   ↓
Skills
   ↓
Related Developers
```

and:

```text
Developer
   ↓
Projects
   ↓
Shared Projects
   ↓
Other Developers
```

These relationships demonstrate the value of using graph-based data for developer discovery and recommendation scenarios.

## Security

Sensitive configuration is intentionally excluded from source control.

The backend `.gitignore` excludes:

```text
.env
node_modules/
```

Database credentials should always remain in the local environment configuration.

## Testing

The application can be tested through the browser and directly through the REST API.

Example:

```bash
curl -i http://localhost:5001/api/developers
```

A successful API request should return:

```text
HTTP/1.1 200 OK
```

The UI should then dynamically display the corresponding graph data.

## GitHub Repository

Source code:

https://github.com/deepakcho-tech/WexaAssignment

## Project Status

The core WEXA Developer Graph Explorer functionality is implemented and operational, including:

* Developer selection
* Developer profiles
* Skills
* Projects
* Companies
* Graph traversal
* Developer recommendations
* Shared projects
* Developer network relationships
* React frontend
* Express backend
* CognoDB integration
* GitHub source control
