from fastapi import APIRouter, HTTPException, status
from MyDbContext import SessionDep
from sqlmodel import select
from models.user import Users, User

router = APIRouter(prefix="/users", tags=["Users"])


@router.post("", response_model=Users, status_code=status.HTTP_201_CREATED)
def create_user(user: User, session: SessionDep):
    existing = session.exec(select(Users).where(Users.correo == user.correo)).first()
    if existing:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="El correo ya esta registrado")
    db_user = Users(
        nombre=user.nombre,
        correo=user.correo,
        password=user.password,
        activo=True,
    )
    session.add(db_user)
    session.commit()
    session.refresh(db_user)
    return db_user


@router.get("", response_model=list[Users])
def list_users(session: SessionDep):
    return session.exec(select(Users)).all()


@router.get("/{user_id}", response_model=Users)
def get_user(user_id: int, session: SessionDep):
    user = session.get(Users, user_id)
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Usuario no encontrado")
    return user


@router.put("/{user_id}", response_model=Users)
def update_user(user_id: int, user_data: User, session: SessionDep):
    db_user = session.get(Users, user_id)
    if not db_user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Usuario no encontrado")
    existing = session.exec(
        select(Users).where(Users.correo == user_data.correo, Users.id != user_id)
    ).first()
    if existing:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="El correo ya esta registrado")
    db_user.nombre = user_data.nombre
    db_user.correo = user_data.correo
    db_user.password = user_data.password
    session.add(db_user)
    session.commit()
    session.refresh(db_user)
    return db_user


@router.delete("/{user_id}")
def delete_user(user_id: int, session: SessionDep):
    db_user = session.get(Users, user_id)
    if not db_user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Usuario no encontrado")
    session.delete(db_user)
    session.commit()
    return {"message": "Usuario eliminado", "id": user_id}
