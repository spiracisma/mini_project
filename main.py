from datetime import datetime, timedelta, timezone

import bcrypt
import jwt
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field
from sqlmodel import Field as DBField, Session, SQLModel, create_engine, select

# Phrase secrète pour signer les badges de connexion (suffisant pour un exercice)
SECRET_KEY = "ma-phrase-secrete-pour-lexercice-pulse-2026"


# ---------- La base de données ----------
# Une table "user" avec 3 colonnes : id, email, mot de passe haché
class User(SQLModel, table=True):
    id: int | None = DBField(default=None, primary_key=True)
    email: str = DBField(unique=True)
    hashed_password: str  # jamais le mot de passe en clair !


engine = create_engine("sqlite:///pulse.db", connect_args={"check_same_thread": False})
SQLModel.metadata.create_all(engine)  # crée le fichier pulse.db et la table


# ---------- Ce que le front nous envoie ----------
class Credentials(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=72)


# ---------- Le serveur ----------
app = FastAPI(title="Pulse API")

# Autorise le site de tes amis à appeler ton serveur
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def make_token(user_id: int) -> str:
    """Fabrique le badge de connexion, valable 60 minutes."""
    expire = datetime.now(timezone.utc) + timedelta(minutes=60)
    return jwt.encode({"sub": str(user_id), "exp": expire}, SECRET_KEY, algorithm="HS256")


@app.post("/signup", status_code=201)
def signup(data: Credentials):
    email = data.email.lower()
    with Session(engine) as session:
        # 1. Cet email existe déjà ?
        existing = session.exec(select(User).where(User.email == email)).first()
        if existing:
            raise HTTPException(status_code=409, detail="Email already registered")

        # 2. On "hache" le mot de passe, puis on enregistre l'utilisateur
        hashed = bcrypt.hashpw(data.password.encode(), bcrypt.gensalt()).decode()
        user = User(email=email, hashed_password=hashed)
        session.add(user)
        session.commit()
        session.refresh(user)

        # 3. On renvoie le badge de connexion
        return {"access_token": make_token(user.id), "email": user.email}


@app.post("/login")
def login(data: Credentials):
    email = data.email.lower()
    with Session(engine) as session:
        user = session.exec(select(User).where(User.email == email)).first()

        # Message volontairement vague : on ne dit pas si c'est l'email ou le mot de passe
        if user is None or not bcrypt.checkpw(
            data.password.encode(), user.hashed_password.encode()
        ):
            raise HTTPException(status_code=401, detail="Invalid credentials")

        return {"access_token": make_token(user.id), "email": user.email}