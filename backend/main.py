from route_optimizer import optimize_route
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from sqlalchemy.orm import Session

from database import Base, engine, SessionLocal
from models import Emergency, Team, Resource, Simulation, AgentLog
from schemas import (
    EmergencyCreate,
    EmergencyResponse,
    EmergencyUpdate,

    TeamCreate,
    TeamResponse,
    TeamUpdate,

    ResourceCreate,
    ResourceResponse,
    ResourceUpdate,

    SimulationCreate,
    SimulationResponse,
    SimulationUpdate,

    AgentLogCreate,
    AgentLogResponse,
    AgentLogUpdate
)


# Create database tables
Base.metadata.create_all(bind=engine)


# Create FastAPI application
app = FastAPI(
    title="SANKATMITRA API",
    description="AI-Powered Emergency Response Management System",
    version="1.0.0"
)


# Allow frontend communication
# CORS CONFIGURATION

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database connection
def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


# HOME ROUTE
@app.get("/")
def home():
    return {
        "message": "Welcome to SANKATMITRA Backend!",
        "status": "running",
        "version": "1.0.0"
    }


# HEALTH CHECK
@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "project": "SANKATMITRA",
        "backend": "FastAPI"
    }


# 1. GET ALL EMERGENCIES
@app.get(
    "/api/emergencies",
    response_model=list[EmergencyResponse]
)
def get_emergencies(db: Session = Depends(get_db)):

    emergencies = db.query(Emergency).all()

    return emergencies


# 2. ADD NEW EMERGENCY
@app.post(
    "/api/emergencies",
    response_model=EmergencyResponse
)
def create_emergency(
    emergency: EmergencyCreate,
    db: Session = Depends(get_db)
):

    new_emergency = Emergency(
        emergency_type=emergency.emergency_type,
        location=emergency.location,
        priority=emergency.priority,
        description=emergency.description,
        status="Pending"
    )

    db.add(new_emergency)
    db.commit()
    db.refresh(new_emergency)

    return new_emergency


# 3. UPDATE EMERGENCY
@app.put(
    "/api/emergencies/{emergency_id}",
    response_model=EmergencyResponse
)
def update_emergency(
    emergency_id: int,
    emergency: EmergencyUpdate,
    db: Session = Depends(get_db)
):

    existing_emergency = db.query(Emergency).filter(
        Emergency.id == emergency_id
    ).first()

    if existing_emergency is None:
        raise HTTPException(
            status_code=404,
            detail="Emergency not found"
        )

    update_data = emergency.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(existing_emergency, key, value)

    db.commit()
    db.refresh(existing_emergency)

    return existing_emergency


# 4. DELETE EMERGENCY
@app.delete("/api/emergencies/{emergency_id}")
def delete_emergency(
    emergency_id: int,
    db: Session = Depends(get_db)
):

    existing_emergency = db.query(Emergency).filter(
        Emergency.id == emergency_id
    ).first()

    if existing_emergency is None:
        raise HTTPException(
            status_code=404,
            detail="Emergency not found"
        )

    db.delete(existing_emergency)
    db.commit()

    return {
        "message": "Emergency deleted successfully",
        "id": emergency_id
    }

# =====================================
# TEAM MANAGEMENT APIs
# =====================================

# 1. GET ALL TEAMS
@app.get(
    "/api/teams",
    response_model=list[TeamResponse]
)
def get_teams(db: Session = Depends(get_db)):

    teams = db.query(Team).all()

    return teams


# 2. ADD NEW TEAM
@app.post(
    "/api/teams",
    response_model=TeamResponse
)
def create_team(
    team: TeamCreate,
    db: Session = Depends(get_db)
):

    new_team = Team(
        name=team.name,
        team_type=team.team_type,
        location=team.location,
        status=team.status
    )

    db.add(new_team)
    db.commit()
    db.refresh(new_team)

    return new_team


# 3. UPDATE TEAM
@app.put(
    "/api/teams/{team_id}",
    response_model=TeamResponse
)
def update_team(
    team_id: int,
    team: TeamUpdate,
    db: Session = Depends(get_db)
):

    existing_team = db.query(Team).filter(
        Team.id == team_id
    ).first()

    if existing_team is None:
        raise HTTPException(
            status_code=404,
            detail="Team not found"
        )

    update_data = team.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(existing_team, key, value)

    db.commit()
    db.refresh(existing_team)

    return existing_team


# 4. DELETE TEAM
@app.delete("/api/teams/{team_id}")
def delete_team(
    team_id: int,
    db: Session = Depends(get_db)
):

    existing_team = db.query(Team).filter(
        Team.id == team_id
    ).first()

    if existing_team is None:
        raise HTTPException(
            status_code=404,
            detail="Team not found"
        )

    db.delete(existing_team)
    db.commit()

    return {
        "message": "Team deleted successfully",
        "id": team_id
    }

# =====================================
# RESOURCE MANAGEMENT APIs
# =====================================

# 1. GET ALL RESOURCES
@app.get(
    "/api/resources",
    response_model=list[ResourceResponse]
)
def get_resources(db: Session = Depends(get_db)):

    resources = db.query(Resource).all()

    return resources


# 2. ADD NEW RESOURCE
@app.post(
    "/api/resources",
    response_model=ResourceResponse
)
def create_resource(
    resource: ResourceCreate,
    db: Session = Depends(get_db)
):

    new_resource = Resource(
        name=resource.name,
        category=resource.category,
        quantity=resource.quantity,
        location=resource.location,
        status=resource.status
    )

    db.add(new_resource)
    db.commit()
    db.refresh(new_resource)

    return new_resource


# 3. UPDATE RESOURCE
@app.put(
    "/api/resources/{resource_id}",
    response_model=ResourceResponse
)
def update_resource(
    resource_id: int,
    resource: ResourceUpdate,
    db: Session = Depends(get_db)
):

    existing_resource = db.query(Resource).filter(
        Resource.id == resource_id
    ).first()

    if existing_resource is None:
        raise HTTPException(
            status_code=404,
            detail="Resource not found"
        )

    update_data = resource.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(existing_resource, key, value)

    db.commit()
    db.refresh(existing_resource)

    return existing_resource


# 4. DELETE RESOURCE
@app.delete("/api/resources/{resource_id}")
def delete_resource(
    resource_id: int,
    db: Session = Depends(get_db)
):

    existing_resource = db.query(Resource).filter(
        Resource.id == resource_id
    ).first()

    if existing_resource is None:
        raise HTTPException(
            status_code=404,
            detail="Resource not found"
        )

    db.delete(existing_resource)
    db.commit()

    return {
        "message": "Resource deleted successfully",
        "id": resource_id
    }

# =====================================
# SIMULATION MANAGEMENT APIs
# =====================================

# 1. GET ALL SIMULATIONS
@app.get(
    "/api/simulations",
    response_model=list[SimulationResponse]
)
def get_simulations(db: Session = Depends(get_db)):

    simulations = db.query(Simulation).all()

    return simulations


# 2. CREATE SIMULATION
@app.post(
    "/api/simulations",
    response_model=SimulationResponse
)
def create_simulation(
    simulation: SimulationCreate,
    db: Session = Depends(get_db)
):

    new_simulation = Simulation(
        emergency_type=simulation.emergency_type,
        location=simulation.location,
        severity=simulation.severity,
        status=simulation.status
    )

    db.add(new_simulation)
    db.commit()
    db.refresh(new_simulation)

    return new_simulation


# 3. UPDATE SIMULATION
@app.put(
    "/api/simulations/{simulation_id}",
    response_model=SimulationResponse
)
def update_simulation(
    simulation_id: int,
    simulation: SimulationUpdate,
    db: Session = Depends(get_db)
):

    existing_simulation = db.query(Simulation).filter(
        Simulation.id == simulation_id
    ).first()

    if existing_simulation is None:
        raise HTTPException(
            status_code=404,
            detail="Simulation not found"
        )

    update_data = simulation.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(existing_simulation, key, value)

    db.commit()
    db.refresh(existing_simulation)

    return existing_simulation


# 4. DELETE SIMULATION
@app.delete("/api/simulations/{simulation_id}")
def delete_simulation(
    simulation_id: int,
    db: Session = Depends(get_db)
):

    existing_simulation = db.query(Simulation).filter(
        Simulation.id == simulation_id
    ).first()

    if existing_simulation is None:
        raise HTTPException(
            status_code=404,
            detail="Simulation not found"
        )

    db.delete(existing_simulation)
    db.commit()

    return {
        "message": "Simulation deleted successfully",
        "id": simulation_id
    }

# =====================================
# AI AGENT ACTIVITY LOG APIs
# =====================================

# 1. GET ALL AGENT LOGS
@app.get(
    "/api/agents/logs",
    response_model=list[AgentLogResponse]
)
def get_agent_logs(db: Session = Depends(get_db)):

    logs = db.query(AgentLog).order_by(
        AgentLog.id.desc()
    ).all()

    return logs


# 2. CREATE AGENT LOG
@app.post(
    "/api/agents/logs",
    response_model=AgentLogResponse
)
def create_agent_log(
    log: AgentLogCreate,
    db: Session = Depends(get_db)
):

    new_log = AgentLog(
        agent_name=log.agent_name,
        action=log.action,
        status=log.status
    )

    db.add(new_log)
    db.commit()
    db.refresh(new_log)

    return new_log


# 3. UPDATE AGENT LOG
@app.put(
    "/api/agents/logs/{log_id}",
    response_model=AgentLogResponse
)
def update_agent_log(
    log_id: int,
    log: AgentLogUpdate,
    db: Session = Depends(get_db)
):

    existing_log = db.query(AgentLog).filter(
        AgentLog.id == log_id
    ).first()

    if existing_log is None:
        raise HTTPException(
            status_code=404,
            detail="Agent log not found"
        )

    update_data = log.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(existing_log, key, value)

    db.commit()
    db.refresh(existing_log)

    return existing_log


# 4. DELETE AGENT LOG
@app.delete("/api/agents/logs/{log_id}")
def delete_agent_log(
    log_id: int,
    db: Session = Depends(get_db)
):

    existing_log = db.query(AgentLog).filter(
        AgentLog.id == log_id
    ).first()

    if existing_log is None:
        raise HTTPException(
            status_code=404,
            detail="Agent log not found"
        )

    db.delete(existing_log)
    db.commit()

    return {
        "message": "Agent log deleted successfully",
        "id": log_id
    }

# ROUTE OPTIMIZATION API

@app.get("/api/routes/optimize")
def optimize_route_api(
    start_location: str,
    destination: str
):
    result = optimize_route(
        start_location,
        destination
    )

    if "error" in result:
        raise HTTPException(
            status_code=400,
            detail=result["error"]
        )

    return result