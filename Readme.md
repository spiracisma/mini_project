--(English version below)--


## VERSION Français \

> **À lire en premier** : il n'y a pas de serveur en ligne. Chacun doit
> **lancer le backend sur son propre PC** (voir les étapes plus bas), puis
> appeler l'API à cette adresse depuis son front :
>
> **`http://127.0.0.1:8000`**
>
> - Créer un compte : `POST http://127.0.0.1:8000/signup`
> - Se connecter : `POST http://127.0.0.1:8000/login`
>
> Garde le terminal du backend ouvert pendant que tu travailles sur le front.


## Prérequis

- Python  (sur Windows, cocher "Add Python to PATH" à l'installation)
- Git

## Lancer le projet

1. Télécharger le projet et passer sur la branche backend :

```bash
git clone https://github.com/NOM/mini-project.git
cd mini-project
git checkout backend
```

2. Créer l'environnement virtuel :

```bash
# Windows
python -m venv .venv

# Mac / Linux
python3 -m venv .venv
```

> Linux (Ubuntu/Debian) : si cette commande échoue, installe d'abord
> `sudo apt install python3-venv`, puis recommence.

3. **Windows ** (Mac et Linux : passe directement à l'étape 4).
   Autorise les scripts, une seule fois par ordinateur.
   Réponds `O` (ou `Y`) si une question s'affiche :

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

4. Activer l'environnement :

```bash
# Windows
.venv\Scripts\activate

# Mac / Linux
source .venv/bin/activate
```

Tu dois voir `(.venv)` au début de la ligne du terminal.

5. Installer les dépendances :

```bash
pip install -r requirements.txt
```

6. Lancer le serveur :

```bash
uvicorn main:app --reload
```

Quand tu vois `Application startup complete`, le backend tourne.
Laisse ce terminal ouvert pendant que tu travailles.

Documentation interactive de l'API : http://127.0.0.1:8000/docs

## Routes

- `POST /signup` : body `{ "email": "...", "password": "..." }` (8 caractères min).
  Renvoie 201 + `{ "access_token": "...", "email": "..." }`
- `POST /login` : même body. Renvoie 200 + `{ "access_token": "...", "email": "..." }`

## Erreurs

| Code | Signification | Format de `detail` |
|---|---|---|
| 401 | Email ou mot de passe incorrect | texte : "Invalid credentials" |
| 409 | Email déjà utilisé | texte : "Email already registered" |
| 422 | Données invalides (email mal formé, mot de passe trop court) | **liste** d'erreurs |

## Problèmes fréquents

- **`python n'est pas reconnu`** : Python n'est pas dans le PATH. Réinstalle-le en cochant "Add Python to PATH".
- **`git n'est pas reconnu`** : installe Git, puis ferme et rouvre VS Code.
- **`uvicorn n'est pas reconnu`** : l'environnement n'est pas activé (étape 4).
- **`ModuleNotFoundError`** : les dépendances ne sont pas installées (étape 5).
- **Erreur rouge sur l'exécution de scripts** : fais l'étape 3, puis refais l'étape 4.













----------------------------------------------------------------------------------------------------------------------
## ENGLISH VERSION /

> **Read this first**: there is no online server. Everyone must **run the
> backend on their own PC** (see the steps below), then call the API from
> their front end at this address:
>
> **`http://127.0.0.1:8000`**
>
> - Create an account: `POST http://127.0.0.1:8000/signup`
> - Log in: `POST http://127.0.0.1:8000/login`
>
> Keep the backend terminal open while you work on the front end.


## Prerequisites

- Python (on Windows, check "Add Python to PATH" during installation)
- Git

## Running the project

1. Download the project and switch to the backend branch:

```bash
git clone https://github.com/NOM/mini-project.git
cd mini-project
git checkout backend
```

2. Create the virtual environment:

```bash
# Windows
python -m venv .venv

# Mac / Linux
python3 -m venv .venv
```

> Linux (Ubuntu/Debian): if this command fails, first install
> `sudo apt install python3-venv`, then try again.

3. **Windows** (Mac and Linux: skip to step 4).
   Allow scripts to run (only once per computer).
   Answer `Y` (or `O` on a French system) if prompted:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

4. Activate the environment:

```bash
# Windows
.venv\Scripts\activate

# Mac / Linux
source .venv/bin/activate
```

You should see `(.venv)` at the start of the terminal line.

5. Install the dependencies:

```bash
pip install -r requirements.txt
```

6. Start the server:

```bash
uvicorn main:app --reload
```

When you see `Application startup complete`, the backend is running.
Keep this terminal open while you work.

Interactive API documentation: http://127.0.0.1:8000/docs

## Routes

- `POST /signup`: body `{ "email": "...", "password": "..." }` (minimum 8 characters).
  Returns 201 + `{ "access_token": "...", "email": "..." }`
- `POST /login`: same body. Returns 200 + `{ "access_token": "...", "email": "..." }`

## Errors

| Code | Meaning | `detail` format |
|---|---|---|
| 401 | Incorrect email or password | string: "Invalid credentials" |
| 409 | Email already in use | string: "Email already registered" |
| 422 | Invalid data (malformed email, password too short) | **list** of errors |

## Common issues

- **`python is not recognized`**: Python is not in the PATH. Reinstall it and check "Add Python to PATH".
- **`git is not recognized`**: install Git, then close and reopen VS Code.
- **`uvicorn is not recognized`**: the environment is not activated (step 4).
- **`ModuleNotFoundError`**: the dependencies are not installed (step 5).
- **Red error about running scripts**: complete step 3, then redo step 4.