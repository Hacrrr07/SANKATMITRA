# 🚨 SANKATMITRA
### AI-Powered Multi-Agent Emergency Response & Dynamic Resource Optimization System

SANKATMITRA is an intelligent emergency response management platform designed to support disaster management teams through coordinated emergency monitoring, resource management, team coordination, and route optimization.

The system provides a centralized dashboard where emergency incidents, response teams, available resources, and simulated AI-agent activities can be monitored and managed.

Our goal is to demonstrate how technology, intelligent coordination, and optimized resource allocation can support faster and more organized disaster response.

---

## 🎯 Project Vision

To build a smart, scalable, and coordinated emergency response platform that helps disaster management authorities make informed decisions, manage resources efficiently, and improve emergency response coordination.

---

## ✨ Key Features

### 1. 📊 Dashboard
- Centralized emergency response overview.
- Emergency statistics and activity summaries.
- Team and resource availability indicators.
- Backend health monitoring.

### 2. 🗺️ Live Emergency Map
- Interactive map interface.
- Emergency location markers.
- Incident details and location information.
- Simulated geographical data.

### 3. 🚨 Emergency Management
- Create and manage emergency incidents.
- View emergency details and status.
- Update and delete emergency records.

### 4. 🤖 AI Agent Centre
- Six specialized agent roles.
- Agent activity monitoring.
- Agent log management.
- Centralized coordination interface.

### 5. 👥 Team Management
- Manage emergency response teams.
- Track team availability.
- Update team information and status.

### 6. 🚑 Route Optimization
- Simulated route optimization.
- Location-based route selection.
- Route distance and travel information.

### 7. 📦 Resource Management
- Manage emergency resources.
- Track resource quantities.
- Monitor resource availability.

### 8. 📈 Analytics
- Emergency type distribution.
- Emergency status visualization.
- Team availability charts.
- Resource category analysis.

### 9. 🧪 Simulation Centre
- Create emergency simulations.
- Manage simulated disaster scenarios.
- Monitor simulation records and status.

---

## 🧠 Multi-Agent Architecture

SANKATMITRA demonstrates a coordinated multi-agent architecture with six specialized agent roles.

| Agent | Responsibility |
|---|---|
| 🔍 Detection Agent | Identifies and records emergency incidents. |
| 🧠 Analysis Agent | Organizes incident information for assessment. |
| 📦 Allocation Agent | Supports resource allocation decisions. |
| 🗺️ Navigation Agent | Supports route planning and optimization. |
| 🚑 Resource Agent | Monitors resource availability and requirements. |
| 🤝 Coordination Agent | Supports coordination between response teams. |

### Agent Coordination Workflow

1. Emergency information is recorded.
2. Incident information is organized for analysis.
3. Resource requirements are considered.
4. Route information is evaluated.
5. Team and resource coordination is supported.
6. Activities are recorded in the agent logs.

**Note:** These are prototype agent roles. Agent logs are manually recorded; autonomous AI inference is not currently implemented.

---

## 💻 Technology Stack

### Frontend
- React.js
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React
- Recharts
- Leaflet
- OpenStreetMap

### Backend
- Python
- FastAPI
- SQLAlchemy
- Uvicorn
- Pydantic

### Database
- SQLite

### Optimization & Algorithms
- NetworkX
- Graph-based route optimization

### Development Tools
- Visual Studio Code
- Git
- GitHub
- PowerShell

---

## 🏗️ System Architecture

SANKATMITRA follows a frontend-backend architecture.

### Frontend Layer
Provides the user interface for:
- Emergency monitoring
- Team management
- Resource management
- Route optimization
- Analytics and simulations

### Backend Layer
Responsible for:
- REST API endpoints
- Emergency record management
- Team and resource operations
- Simulation management
- Agent activity logs
- Route optimization

### Database Layer
SQLite stores application records and supports data management through SQLAlchemy.

### System Workflow

1. Users interact with the React frontend.
2. Frontend requests are sent to the FastAPI backend.
3. Backend processes the requests.
4. Application records are stored or retrieved from SQLite.
5. Results are returned to the frontend.
6. Information is displayed through dashboards, maps, tables, and charts.

---

## 📂 Project Structure

```text
SANKATMITRA/
│
├── backend/
│   ├── database.py
│   ├── main.py
│   ├── models.py
│   ├── route_optimizer.py
│   └── schemas.py
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── type/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   │
│   ├── package.json
│   └── vite.config.ts
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md