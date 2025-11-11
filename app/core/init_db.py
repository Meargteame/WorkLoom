"""
Database initialization script for WorkLoom.
This script creates all tables in the database.
"""

from app.core.database import Base, engine
from app.models.user import User
from app.models.project import Project
from app.models.task import Task

def init_db():
    """
    Initialize the database by creating all tables.
    """
    print("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    print("Database tables created successfully!")

if __name__ == "__main__":
    init_db()