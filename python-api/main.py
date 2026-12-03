from fastapi import FastAPI
from MyDbContext import create_all_tables
from app.routers.user_router import router as user_router

app = FastAPI(lifespan=create_all_tables)
app.include_router(user_router)

@app.get("/")
def test():
    return {"Hello"}