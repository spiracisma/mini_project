# Pulse : site web + backend / web site + backend

**Langues / Languages :** [Français](#-version-française) | [English](#-english-version)

---
---

# 🇫🇷 Version française

Application de gym : un site web (HTML / CSS / JS) connecté à un backend FastAPI.
Pour l'instant, l'inscription et la connexion fonctionnent de bout en bout.

## 1. Structure du projet

```
mini_project
├── main.py              → le backend (FastAPI)
├── requirements.txt     → les paquets Python à installer
├── pulse.db             → la base de données (créée automatiquement, non versionnée)
└── web
    ├── index.html       → page d'accueil
    ├── statics Page/    → page statistiques (stat.html, stat.css, stat.js)
    └── web
        ├── LoginPage/   → page de connexion  (index.html, style.css, script.js)
        └── SigninPage/  → page d'inscription (index.html, style.css, script.js)
```

## 2. Ce qu'il faut avoir installé

- **Python** : https://www.python.org


## 3. Récupérer le projet

> **Windows :** ne mets pas le projet dans OneDrive (ça bloque Git). Utilise `C:\dev`.

**Windows (PowerShell)**

```powershell
mkdir C:\dev
cd C:\dev
git clone https://github.com/spiracisma/mini_project.git
cd mini_project
git checkout integration
code .
```

**Mac / Linux (Terminal)**

```bash
mkdir -p ~/dev
cd ~/dev
git clone https://github.com/spiracisma/mini_project.git
cd mini_project
git checkout integration
code .
```

La branche `integration` contient le site web **et** le backend réunis.
Si `code .` n'est pas reconnu : dans VS Code, **Fichier > Ouvrir le dossier**.
(Sur Mac : dans VS Code, `Cmd + Shift + P` puis « Shell Command: Install 'code' command in PATH ».)

## 4. Installer le backend (une seule fois)

À la racine du projet :

**Windows (PowerShell)**

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

La première ligne autorise PowerShell à activer le venv. Elle n'est valable que pour la fenêtre de terminal en cours : **retape-la à chaque nouveau terminal**, avant `.venv\Scripts\activate`. Si PowerShell demande une confirmation, réponds `O` (ou `Y`).

**Mac / Linux**

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Tu dois voir `(.venv)` au début de la ligne du terminal.

## 5. Lancer le backend

**Windows**

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
.venv\Scripts\activate
uvicorn main:app --reload
```

**Mac / Linux**

```bash
source .venv/bin/activate
uvicorn main:app --reload
```

Quand tu vois `Application startup complete`, le serveur tourne sur **http://127.0.0.1:8000**.

- **Laisse ce terminal ouvert** pendant que tu utilises le site.
- Pour arrêter le serveur : `Ctrl + C`.
- La liste des routes est visible sur http://127.0.0.1:8000/docs

## 6. Utiliser le site

Avec le backend allumé, ouvre les pages dans ton navigateur :

| Page | Fichier |
|---|---|
| Inscription | `web/web/SigninPage/index.html` |
| Connexion | `web/web/LoginPage/index.html` |
| Statistiques | `web/statics Page/stat.html` |

Comment ouvrir un fichier dans le navigateur :

- **Windows :** clic droit sur le fichier dans VS Code, **Reveal in File Explorer**, puis double-clic.
- **Mac :** clic droit, **Reveal in Finder**, puis double-clic. Ou dans le terminal : `open web/web/SigninPage/index.html`
- **Linux :** clic droit, **Reveal in File Explorer**, puis double-clic. Ou : `xdg-open web/web/SigninPage/index.html`

### Test rapide

1. Ouvre la page d'inscription.
2. Entre un email et un mot de passe de **8 caractères minimum** (72 maximum).
3. Clique sur **Sign in** : tu arrives sur la page statistiques.
4. Réessaie avec le même email : le message *« This email is already registered »* s'affiche.
5. Ouvre la page de connexion et connecte-toi avec ce compte.
6. Essaie un mauvais mot de passe : le message *« Invalid email or password »* s'affiche.

## 7. Comment le site parle au backend

Chaque page (Login et Signin) a un fichier `script.js` qui envoie les données au backend.
L'adresse du backend est écrite **en haut de chaque `script.js`** :

```javascript
const API = "http://127.0.0.1:8000";
```


Codes d'erreur : `409` email déjà utilisé, `401` identifiants incorrects, `422` données invalides.
Après connexion, le navigateur garde le `token` et l'`email` dans `localStorage`.

## 8. Problèmes fréquents

| Problème | Solution |
|---|---|
| `uvicorn` n'est pas reconnu | Active le venv puis `pip install -r requirements.txt` |
| Erreur rouge « execution policy » / « running scripts is disabled » (Windows) | Tape `Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned` puis refais l'activation |
| `python` introuvable sur Mac/Linux | Utilise `python3` à la place |
| `ensurepip` / `venv` introuvable sur Linux | `sudo apt install python3-venv` |
| `permission denied` sur `activate` (Mac/Linux) | Utilise `source .venv/bin/activate` (pas `./activate`) |
| Message « Cannot reach the server » sur le site | Le backend n'est pas lancé : `uvicorn main:app --reload` |
| Port 8000 déjà utilisé | Lance `uvicorn main:app --reload --port 8001` et change `API` dans les `script.js` |
| `refusing to merge unrelated histories` | `git merge origin/<branche> --allow-unrelated-histories` |
| Erreur réseau pendant `git clone` | `git config --global http.postBuffer 524288000` puis recommence |
| Impossible de supprimer un dossier (Windows) | Il est dans OneDrive : déplace le projet dans `C:\dev` |

## 9. Reste à faire
- Connecter l'**application** (dossier `app`) au même backend.

---
---

# 🇬🇧 English version

A gym app: a website (HTML / CSS / JS) connected to a FastAPI backend.
Sign-up and login currently work end to end.

## 1. Project structure

```
mini_project
├── main.py              → the backend (FastAPI)
├── requirements.txt     → Python packages to install
├── pulse.db             → the database (created automatically, not versioned)
└── web
    ├── index.html       → home page
    ├── statics Page/    → statistics page (stat.html, stat.css, stat.js)
    └── web
        ├── LoginPage/   → login page   (index.html, style.css, script.js)
        └── SigninPage/  → sign-up page (index.html, style.css, script.js)
```

## 2. Requirements

- **Python 3.10 or newer**: https://www.python.org


## 3. Get the project

> **Windows:** do not keep the project inside OneDrive (it locks Git files). Use `C:\dev`.

**Windows (PowerShell)**

```powershell
mkdir C:\dev
cd C:\dev
git clone https://github.com/spiracisma/mini_project.git
cd mini_project
git checkout integration
code .
```

**Mac / Linux (Terminal)**

```bash
mkdir -p ~/dev
cd ~/dev
git clone https://github.com/spiracisma/mini_project.git
cd mini_project
git checkout integration
code .
```

The `integration` branch contains the website **and** the backend together.
If `code .` is not recognised: in VS Code, use **File > Open Folder**.
(On Mac: in VS Code, press `Cmd + Shift + P` and run "Shell Command: Install 'code' command in PATH".)

## 4. Install the backend (once)

From the project root:

**Windows (PowerShell)**

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

The first line allows PowerShell to activate the venv. It only lasts for the current terminal window: **run it again in every new terminal**, before `.venv\Scripts\activate`. If PowerShell asks for confirmation, answer `Y`.

**Mac / Linux**

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

You should see `(.venv)` at the start of your terminal line.

## 5. Run the backend

**Windows**

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
.venv\Scripts\activate
uvicorn main:app --reload
```

**Mac / Linux**

```bash
source .venv/bin/activate
uvicorn main:app --reload
```

When you see `Application startup complete`, the server is running at **http://127.0.0.1:8000**.

- **Keep this terminal open** while you use the website.
- To stop the server: `Ctrl + C`.
- The list of routes is available at http://127.0.0.1:8000/docs

## 6. Use the website

With the backend running, open the pages in your browser:

| Page | File |
|---|---|
| Sign up | `web/web/SigninPage/index.html` |
| Log in | `web/web/LoginPage/index.html` |
| Statistics | `web/statics Page/stat.html` |

How to open a file in the browser:

- **Windows:** right-click the file in VS Code, **Reveal in File Explorer**, then double-click.
- **Mac:** right-click, **Reveal in Finder**, then double-click. Or in the terminal: `open web/web/SigninPage/index.html`
- **Linux:** right-click, **Reveal in File Explorer**, then double-click. Or: `xdg-open web/web/SigninPage/index.html`

### Quick test

1. Open the sign-up page.
2. Enter an email and a password of **at least 8 characters** (72 maximum).
3. Click **Sign in**: you land on the statistics page.
4. Try the same email again: the message *"This email is already registered"* appears.
5. Open the login page and log in with that account.
6. Try a wrong password: the message *"Invalid email or password"* appears.

## 7. How the website talks to the backend

Each page (Login and Signin) has a `script.js` file that sends the data to the backend.
The backend address is written **at the top of each `script.js`**:

```javascript
const API = "http://127.0.0.1:8000";
```

Error codes: `409` email already registered, `401` wrong credentials, `422` invalid data.
After logging in, the browser stores the `token` and `email` in `localStorage`.

## 8. Common problems

| Problem | Fix |
|---|---|
| `uvicorn` is not recognised | Activate the venv, then `pip install -r requirements.txt` |
| Red "execution policy" / "running scripts is disabled" error (Windows) | Run `Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned`, then activate again |
| `python` not found on Mac/Linux | Use `python3` instead |
| `ensurepip` / `venv` missing on Linux | `sudo apt install python3-venv` |
| `permission denied` on `activate` (Mac/Linux) | Use `source .venv/bin/activate` (not `./activate`) |
| "Cannot reach the server" on the website | The backend is not running: `uvicorn main:app --reload` |
| Port 8000 already in use | Run `uvicorn main:app --reload --port 8001` and change `API` in the `script.js` files |
| `refusing to merge unrelated histories` | `git merge origin/<branch> --allow-unrelated-histories` |
| Network error during `git clone` | `git config --global http.postBuffer 524288000` then retry |
| Cannot delete a folder (Windows) | It is inside OneDrive: move the project to `C:\dev` |


## 9. To do
- Connect the **app** (`app` folder) to the same backend.