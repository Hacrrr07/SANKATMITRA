from pydantic import BaseModel, ConfigDict
from typing import Optional


# Emergency creation schema
class EmergencyCreate(BaseModel):
    emergency_type: str
    location: str
    priority: str = "Medium"
    description: Optional[str] = ""


# Emergency response schema
class EmergencyResponse(BaseModel):
    id: int
    emergency_type: str
    location: str
    priority: str
    description: Optional[str]
    status: str

    model_config = ConfigDict(from_attributes=True)


# Emergency update schema
class EmergencyUpdate(BaseModel):
    emergency_type: Optional[str] = None
    location: Optional[str] = None
    priority: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None

    # Team Creation Schema
class TeamCreate(BaseModel):
    name: str
    team_type: str
    location: str
    status: str = "Available"


# Team Response Schema
class TeamResponse(BaseModel):
    id: int
    name: str
    team_type: str
    location: str
    status: str

    model_config = ConfigDict(from_attributes=True)


# Team Update Schema
class TeamUpdate(BaseModel):
    name: Optional[str] = None
    team_type: Optional[str] = None
    location: Optional[str] = None
    status: Optional[str] = None

    # Resource Creation Schema
class ResourceCreate(BaseModel):
    name: str
    category: str
    quantity: int = 0
    location: str
    status: str = "Available"


# Resource Response Schema
class ResourceResponse(BaseModel):
    id: int
    name: str
    category: str
    quantity: int
    location: str
    status: str

    model_config = ConfigDict(from_attributes=True)


# Resource Update Schema
class ResourceUpdate(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    quantity: Optional[int] = None
    location: Optional[str] = None
    status: Optional[str] = None

    # Simulation Creation Schema
class SimulationCreate(BaseModel):
    emergency_type: str
    location: str
    severity: str = "Medium"
    status: str = "Recorded"


# Simulation Response Schema
class SimulationResponse(BaseModel):
    id: int
    emergency_type: str
    location: str
    severity: str
    status: str

    model_config = ConfigDict(from_attributes=True)


# Simulation Update Schema
class SimulationUpdate(BaseModel):
    emergency_type: Optional[str] = None
    location: Optional[str] = None
    severity: Optional[str] = None
    status: Optional[str] = None

    # AI Agent Log Creation Schema
class AgentLogCreate(BaseModel):
    agent_name: str
    action: str
    status: str = "Completed"


# AI Agent Log Response Schema
class AgentLogResponse(BaseModel):
    id: int
    agent_name: str
    action: str
    status: str

    model_config = ConfigDict(from_attributes=True)


# AI Agent Log Update Schema
class AgentLogUpdate(BaseModel):
    agent_name: Optional[str] = None
    action: Optional[str] = None
    status: Optional[str] = None