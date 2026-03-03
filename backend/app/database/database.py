import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from app.database.connection import get_db

# Load the DATABASE_URL from environment variables
DATABASE_URL = "postgresql://postgres:root@localhost/legal_sarthi"

# Create the SQLAlchemy engine
engine = create_engine(
    DATABASE_URL,
    pool_size=10,  # Set the connection pool size for production
    max_overflow=20,  # Allow extra connections beyond the pool size
    pool_timeout=30,  # Timeout for acquiring a connection
    pool_recycle=1800  # Recycle connections after 30 minutes
)

# Create a configured "Session" class
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class for our models
Base = declarative_base()
