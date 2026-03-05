# 🚀 AI SDR SaaS Platform

AI-powered Sales Development Representative (SDR) automation platform.

---

# 🖥️ Windows Setup Guide

Follow these steps carefully.

---

# 1️⃣ Check If Node.js Is Installed

Open Command Prompt or Git Bash and run:

```bash
node -v
npm -v


2️⃣ Backend Setup
Step 1: Go to Backend Folder
cd ai-sdr-saas/backend

Step 2: Install UV (Python Package Manager)

Make sure Python 3.10+ is installed:

python --version


Now install uv:

pip install uv


Verify:

uv --version

Step 3: Create Virtual Environment
uv venv


Activate it:

.venv\Scripts\activate


You should now see:

(.venv)

Step 4: Install Backend Libraries
uv sync


This installs all dependencies from pyproject.toml.

Step 5: Configure API Keys

Inside backend folder:

copy .env.example .env


Open .env and add your API keys:

OPENAI_API_KEY=your_openai_api_key_here
DATABASE_URL=your_database_url_here
ENV=development


⚠️ Do NOT push your .env file to GitHub.

Step 6: Run Backend Server
uvicorn main:app --reload


Backend will run at:

http://localhost:8000


API Docs:

http://localhost:8000/docs

3️⃣ Frontend Setup

Open a new terminal.

Step 1: Go to Frontend Folder
cd ai-sdr-saas/frontend

Step 2: Install Frontend Dependencies
npm install

Step 3: Run Frontend
npm run dev


Frontend will run at:

http://localhost:8080