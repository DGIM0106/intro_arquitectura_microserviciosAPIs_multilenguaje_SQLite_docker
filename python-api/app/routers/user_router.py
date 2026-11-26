from fastapi import APIRouter, HTTPException, status
from MyDbContext import SessionDep
from sqlmodel import select