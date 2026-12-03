from sqlmodel import SQLModel, create_engine, Session
from typing import Annotated
from fastapi import Depends, FastAPI
from dotenv import load_dotenv
import os

load_dotenv()

string_connection = os.getenv("DATABASE_URL") or "sqlite:///./users.db"
if string_connection.startswith("postgres://"):
    string_connection = string_connection.replace("postgres://", "postgresql+psycopg2://", 1)

engine = create_engine(string_connection)

def create_all_tables(app: FastAPI):
    SQLModel.metadata.create_all(engine)
    yield

def get_session():
    with Session(engine) as session:
        yield session

SessionDep = Annotated[Session, Depends(get_session)]
