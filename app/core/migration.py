"""
Database migration utility for WorkLoom.
This script helps migrate data from SQLite to PostgreSQL.
"""

import os
import sqlite3
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker
from app.core.config import settings
from app.models.user import User, UserRole
from app.models.project import Project, ProjectStatus
from app.models.task import Task, TaskStatus, TaskPriority

def migrate_sqlite_to_postgres():
    """
    Migrate data from SQLite to PostgreSQL.
    """
    # Connect to SQLite database
    sqlite_path = "./workloom.db"
    if not os.path.exists(sqlite_path):
        print("SQLite database not found. Nothing to migrate.")
        return
    
    print("Starting migration from SQLite to PostgreSQL...")
    
    # Connect to both databases
    sqlite_conn = sqlite3.connect(sqlite_path)
    sqlite_cursor = sqlite_conn.cursor()
    
    # PostgreSQL engine
    postgres_engine = create_engine(settings.DATABASE_URL)
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=postgres_engine)
    postgres_session = SessionLocal()
    
    try:
        # Migrate users
        print("Migrating users...")
        sqlite_cursor.execute("SELECT * FROM users")
        users = sqlite_cursor.fetchall()
        user_columns = [description[0] for description in sqlite_cursor.description]
        
        for user_data in users:
            user_dict = dict(zip(user_columns, user_data))
            # Convert role to enum
            if user_dict['role']:
                user_dict['role'] = UserRole(user_dict['role'])
            
            # Create new user in PostgreSQL
            user = User(**user_dict)
            postgres_session.add(user)
        
        postgres_session.commit()
        print(f"Migrated {len(users)} users")
        
        # Migrate projects
        print("Migrating projects...")
        sqlite_cursor.execute("SELECT * FROM projects")
        projects = sqlite_cursor.fetchall()
        project_columns = [description[0] for description in sqlite_cursor.description]
        
        for project_data in projects:
            project_dict = dict(zip(project_columns, project_data))
            # Convert status to enum
            if project_dict['status']:
                project_dict['status'] = ProjectStatus(project_dict['status'])
            
            # Create new project in PostgreSQL
            project = Project(**project_dict)
            postgres_session.add(project)
        
        postgres_session.commit()
        print(f"Migrated {len(projects)} projects")
        
        # Migrate tasks
        print("Migrating tasks...")
        sqlite_cursor.execute("SELECT * FROM tasks")
        tasks = sqlite_cursor.fetchall()
        task_columns = [description[0] for description in sqlite_cursor.description]
        
        for task_data in tasks:
            task_dict = dict(zip(task_columns, task_data))
            # Convert status and priority to enums
            if task_dict['status']:
                task_dict['status'] = TaskStatus(task_dict['status'])
            if task_dict['priority']:
                task_dict['priority'] = TaskPriority(task_dict['priority'])
            
            # Create new task in PostgreSQL
            task = Task(**task_dict)
            postgres_session.add(task)
        
        postgres_session.commit()
        print(f"Migrated {len(tasks)} tasks")
        
        print("Migration completed successfully!")
        
    except Exception as e:
        postgres_session.rollback()
        print(f"Migration failed: {str(e)}")
        raise
    finally:
        sqlite_conn.close()
        postgres_session.close()

if __name__ == "__main__":
    migrate_sqlite_to_postgres()