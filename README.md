# Simple Personal Todo App

A minimal todo application built with **Expo** (React Native) for mobile and **Django REST Framework** for the backend, using **Supabase** as a hosted PostgreSQL database.

This is a personal-use app — one user, one device, no over-engineering.

---

## What You Get

- ✅ Add, complete, and delete todos from your phone
- ✅ Data persists in a cloud database (Supabase PostgreSQL)
- ✅ Simple token-based login (one-time setup)
- ✅ Works via Expo Go — no App Store needed

---

## Prerequisites

Before starting, make sure you have these installed on your computer:

| Tool | How to Install | What It's For |
|---|---|---|
| **Node.js 18+** | [nodejs.org](https://nodejs.org) | Runs the mobile app tooling |
| **Python 3.11+** | [python.org](https://python.org) | Runs the backend server |
| **Docker & Docker Compose** | [docker.com](https://www.docker.com/products/docker-desktop/) | Runs everything together locally |
| **Expo Go app** | Install from App Store / Play Store on your phone | Runs the mobile app on your device |

You also need a **free Supabase account**: [supabase.com](https://supabase.com)

---

## Step-by-Step Setup

### Step 1: Get Your Supabase Database

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Click **"New Project"** — give it any name (e.g., `my-todos`)
3. Set a **database password** — save this somewhere safe!
4. Wait for the project to finish setting up (~1 minute)
5. Go to **Project Settings → Database** (left sidebar)
6. Under **Connection parameters**, note down:
   - **Host** (looks like `db.xxxxxxxxxxxx.supabase.co`)
   - **Database name** (usually `postgres`)
   - **Port** (usually `5432`)
   - **User** (usually `postgres`)
   - **Password** (the one you set in step 3)

### Step 2: Download & Configure the Project

1. Download/clone this project to your computer
2. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
3. Open `.env` in any text editor and fill in your Supabase details from Step 1
4. Set a `DJANGO_SECRET_KEY` — you can generate one at [djecrety.ir](https://djecrety.ir/)

### Step 3: Start the Backend with Docker

Open a terminal in the project folder and run:

```bash
# Install root dependencies (first time only)
npm install

# Start the backend server
npm run docker:up
```

Wait until you see `Starting development server at http://0.0.0.0:8000/`

Then, in a **new terminal window**, run the first-time database setup:

```bash
# Create database tables
npm run backend:migrate

# Create your personal login account
npm run backend:createsuperuser
```

Follow the prompts to set your username and password. This is what you'll use to log into the app.

### Step 4: Start the Mobile App

In a **new terminal window**:

```bash
npm run mobile:start
```

This will show a QR code in your terminal.

1. Open the **Expo Go** app on your phone
2. Scan the QR code (or enter the URL shown)
3. The todo app will load on your phone!
4. Log in with the username and password you created in Step 3

> **Important:** Your phone and computer must be on the **same WiFi network**.

### Step 5: Find Your Computer's Local IP

The mobile app needs to know where your backend server is running.

- **Mac:** Open System Preferences → Network → note your IP (e.g., `192.168.1.42`)
- **Windows:** Open Command Prompt → type `ipconfig` → look for IPv4 Address

Update `API_URL` in your `.env` file:
```
EXPO_PUBLIC_API_URL=http://192.168.1.42:8000/api
```

Then restart the mobile app (`npm run mobile:start`).

---

## Everyday Usage

Once set up, here's what you do each time:

```bash
# Start everything
npm run docker:up

# In another terminal
npm run mobile:start

# Scan QR code with Expo Go on your phone
```

To stop:
```bash
npm run docker:down
```

---

## Project Structure

```
├── backend/               # Django REST API
│   ├── todo_project/      # Django project settings
│   ├── todos/             # Todo app (models, views, serializers)
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── manage.py
│   └── Procfile
├── mobile/                # Expo React Native app
│   ├── app/               # Screens (login, todo list)
│   ├── components/        # Reusable UI components
│   ├── services/          # API communication
│   ├── hooks/             # Data fetching logic
│   ├── utils/             # Token storage helpers
│   ├── app.json
│   └── package.json
├── docker-compose.yml     # Local dev orchestration
├── package.json           # Root monorepo scripts
├── .env.example           # Environment variable template
└── README.md              # This file
```

---

## API Endpoints

| Method | Endpoint | What It Does |
|---|---|---|
| POST | `/api/auth/login/` | Log in and get your auth token |
| GET | `/api/todos/` | List all your todos |
| POST | `/api/todos/` | Create a new todo |
| PATCH | `/api/todos/{id}/` | Update a todo (title or done status) |
| DELETE | `/api/todos/{id}/` | Delete a todo |

---

## Deploying to the Cloud (Optional)

If you want the app to work when your computer is off:

### Backend → Railway (Free Tier)

1. Push the `backend/` folder to a GitHub repository
2. Go to [railway.app](https://railway.app) and connect your GitHub
3. Create a new project from your repo
4. Set these environment variables in Railway:
   - `DJANGO_SECRET_KEY`
   - `SUPABASE_DB_HOST`
   - `SUPABASE_DB_PORT`
   - `SUPABASE_DB_NAME`
   - `SUPABASE_DB_USER`
   - `SUPABASE_DB_PASSWORD`
   - `DJANGO_DEBUG=False`
   - `DJANGO_ALLOWED_HOSTS=your-app.railway.app`
5. Railway auto-deploys from the `Procfile`
6. Update `EXPO_PUBLIC_API_URL` in your `.env` to the Railway URL

### Mobile → Standalone Build (Optional)

For a standalone app on your phone (no Expo Go needed):

```bash
cd mobile
npx eas build --platform android --profile preview
# or for iOS
npx eas build --platform ios --profile preview
```

This creates an APK/IPA you can install directly on your device.

---

## Troubleshooting

| Problem | Solution |
|---|---|
| Can't connect from phone to backend | Make sure phone and computer are on same WiFi. Check your IP address in `EXPO_PUBLIC_API_URL`. |
| Database connection error | Double-check your Supabase credentials in `.env`. Make sure the project is active on supabase.com. |
| Docker won't start | Make sure Docker Desktop is running. Try `npm run docker:down` then `npm run docker:up`. |
| Expo QR code not working | Try pressing `w` to open in browser first to verify it works. Restart with `npm run mobile:start -- --clear`. |
| "Module not found" errors | Run `npm install` in the project root and `cd mobile && npm install`. |

---

## Environment Variables Reference

See `.env.example` for all required variables with descriptions.

---

## License

Personal project — use however you like.
