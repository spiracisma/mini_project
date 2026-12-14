# Pulse - Backend

API de sign up et log in (FastAPI + SQLModel + SQLite).

## Lancer le projet

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Documentation de l'API : http://127.0.0.1:8000/docs

## Routes

- `POST /signup` : body `{ "email": "...", "password": "..." }` (8 caractères min), renvoie 201 + `access_token`
- `POST /login` : même body, renvoie 200 + `access_token`
- Erreurs : 401 (identifiants invalides), 409 (email déjà utilisé), 422 (données invalides)