# ⚙️ AutoProspect Setup Guide

This document explains how to set up and run the **AutoProspect AI Sales Development Representative Platform** locally.

The project consists of:

- **Backend** → FastAPI + CrewAI multi-agent system
- **Frontend** → React + Vite + Tailwind + Shadcn UI

---

# 📋 Prerequisites

Make sure the following tools are installed.

| Tool | Recommended Version |
|-----|--------------------|
| Python | 3.10+ |
| UV Package Manager | Latest |
| Node.js | 18+ |
| npm | Latest |
| Git | Latest |

### Install UV (if not installed)

```
pip install uv
```

or

```
curl -Ls https://astral.sh/uv/install.sh | sh
```

Verify installation

```
uv --version
```

---

# 📦 Clone the Repository

```
git clone https://github.com/your-username/autoprospect.git
cd autoprospect
```

---

# 🧠 Backend Setup

Navigate to backend directory.

```
cd backend
```

Create virtual environment using **uv**.

```
uv venv
```

Activate environment.

### Windows

```
.venv\Scripts\activate
```

### Mac/Linux

```
source .venv/bin/activate
```

Install dependencies.

```
uv sync
```

This installs dependencies defined in:

```
pyproject.toml
```

---

# 🔐 Environment Variables

Create a `.env` file inside the **backend directory**.

Example configuration:

```
OPENAI_API_KEY=your_openai_key
GEMINI_API_KEY=your_gemini_key
OLLAMA_BASE_URL=http://localhost:11434

DATABASE_URL=sqlite:///leads.db

EMAIL_API_KEY=your_email_provider_key
WEB_SEARCH_API_KEY=your_search_key
```

These variables enable:

- LLM providers
- Web search tools
- Email automation
- Database connectivity

---

# ▶️ Run Backend Server

Start the FastAPI server.

```
uv run uvicorn app.main:app --reload
```

Backend will be available at:

```
http://localhost:8000
```

API documentation:

```
http://localhost:8000/docs
```

---

# 💻 Frontend Setup

Open a new terminal and navigate to the frontend directory.

```
cd frontend
```

Install dependencies.

```
npm install
```

Start the development server.

```
npm run dev
```

Frontend will run at:

```
http://localhost:5173
```

---

# 🔄 System Workflow

The AutoProspect system runs the following pipeline:

```
Prospect Search
      ↓
Prospecting Agent (Lead Discovery)
      ↓
Outreach Agent (Email Generation)
      ↓
Follow-Up Agent (Reply Analysis)
      ↓
Meeting Scheduling
```

Agents collaborate using **CrewAI orchestration**.

---

# 📁 Project Structure

```
autoprospect
│
├── backend
│   ├── app
│   │   ├── agents
│   │   │   ├── agents_sdr.py
│   │   │   ├── crew.py
│   │   │   ├── llm_provider.py
│   │   │   └── task.py
│   │   │
│   │   ├── core
│   │   │   └── database.py
│   │   │
│   │   ├── routes
│   │   │   └── campaign.py
│   │   │
│   │   ├── tools
│   │   │   └── prospect_tools.py
│   │   │
│   │   ├── schema.py
│   │   └── main.py
│   │
│   ├── pyproject.toml
│   ├── .env.example
│   └── test.py
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── hooks
│   │   ├── lib
│   │   └── ui
│   │
│   ├── package.json
│   ├── tailwind.config.ts
│   └── vite.config.ts
│
└── README.md
```

---

# 🧪 Running Tests

Backend utility scripts can be executed using:

```
uv run python test.py
```

or

```
uv run python tes_sql.py
```

---

# ⚠️ Troubleshooting

### Dependencies not installing

```
uv sync --reinstall
```

### Port already in use

```
uv run uvicorn app.main:app --reload --port 8001
```

### Node modules issue

```
rm -rf node_modules
npm install
```

---

# 📌 Notes

- Do not commit `.env` files to the repository.
- Use `.env.example` to share environment variable templates.
- Ensure API keys for LLM providers are correctly configured.