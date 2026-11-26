from sqlmodel import SQLModel, create_engine, Session
from typing import Annotated
from fastapi import Depends, FastAPI
import os

string_connection = "sqlite:///./users.db"

engine = create_engine(string_connection)

def create_all_tables(app: FastAPI):
    SQLModel.metadata.create_all(engine)
    yield

def get_session():
    with Session(engine) as session:
        yield session

SessionDep = Annotated[Session, Depends(get_session)]