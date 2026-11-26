from fastapi import FastAPI
from MyDbContext import create_all_tables

app = FastAPI(lifespan=create_all_tables)

@app.get("/")
def test():
    return {"Hello"}