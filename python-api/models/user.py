from sqlmodel import SQLModel, Field

class Users(SQLModel, table=True):
    id: int | None = Field (primary_key=True, default=None)
    nombre: str
    correo: str = Field(unique=True)
    password: str
    activo: bool

class User(SQLModel):
    nombre: str
    correo: str = Field(unique=True)
    password: str