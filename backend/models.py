from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func

from database import Base


# 1. Emergency Table
class Emergency(Base):
    __tablename__ = "emergencies"

    id = Column(Integer, primary_key=True, index=True)
    emergency_type = Column(String(100), nullable=False)
    location = Column(String(200), nullable=False)
    priority = Column(String(50), default="Medium")
    description = Column(Text, default="")
    status = Column(String(50), default="Pending")
    created_at = Column(DateTime(timezone=True), server_default=func.now())


# 2. Response Team Table
class Team(Base):
    __tablename__ = "teams"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(150), nullable=False)
    team_type = Column(String(100), nullable=False)
    location = Column(String(200), nullable=False)
    status = Column(String(50), default="Available")
    created_at = Column(DateTime(timezone=True), server_default=func.now())


# 3. Resource Table
class Resource(Base):
    __tablename__ = "resources"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(150), nullable=False)
    category = Column(String(100), nullable=False)
    quantity = Column(Integer, default=0)
    location = Column(String(200), nullable=False)
    status = Column(String(50), default="Available")
    created_at = Column(DateTime(timezone=True), server_default=func.now())


# 4. Simulation Table
class Simulation(Base):
    __tablename__ = "simulations"

    id = Column(Integer, primary_key=True, index=True)
    emergency_type = Column(String(100), nullable=False)
    location = Column(String(200), nullable=False)
    severity = Column(String(50), default="Medium")
    status = Column(String(50), default="Recorded")
    created_at = Column(DateTime(timezone=True), server_default=func.now())


# 5. AI Agent Activity Log Table
class AgentLog(Base):
    __tablename__ = "agent_logs"

    id = Column(Integer, primary_key=True, index=True)
    agent_name = Column(String(100), nullable=False)
    action = Column(Text, nullable=False)
    status = Column(String(50), default="Completed")
    created_at = Column(DateTime(timezone=True), server_default=func.now())