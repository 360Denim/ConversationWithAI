# Conversation With AI

A full-stack AI chat application built with **Next.js**, **FastAPI**, **LangChain**, and **Groq**.

## Features

* AI-powered chat interface
* FastAPI backend
* Next.js frontend
* LangChain integration
* Groq LLM support
* Provider-based architecture
* Environment-based configuration
* REST API with Swagger documentation

---

## Tech Stack

### Frontend

* Next.js
* React
* TypeScript
* Axios
* Tailwind CSS

### Backend

* FastAPI
* LangChain
* LangChain Groq
* Pydantic
* Pydantic Settings
* Uvicorn

### LLM Provider

* Groq

---

## Project Structure

```text
chat-app/
│
├── backend/
│   ├── api/
│   │   └── chat.py
│   │
│   ├── providers/
│   │   ├── base.py
│   │   ├── factory.py
│   │   └── groq_provider.py
│   │
│   ├── schemas/
│   │   └── chat.py
│   │
│   ├── services/
│   │   └── chat_service.py
│   │
│   ├── config.py
│   └── main.py
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   └── services/
│   │
│   └── package.json
│
├── .env
├── .gitignore
├── pyproject.toml
└── README.md
```

---

## Environment Variables

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key

OPENAI_API_KEY=your_openai_api_key

GOOGLE_API_KEY=your_google_api_key

OPENROUTER_API_KEY=your_openrouter_api_key

DEFAULT_PROVIDER=groq
```

---

## Backend Setup

### Create Virtual Environment

```bash
uv venv
```

### Activate Environment

macOS/Linux

```bash
source .venv/bin/activate
```

### Install Dependencies

```bash
uv sync
```

### Run Backend

```bash
uv run uvicorn backend.main:app --reload
```

Backend URL:

```text
http://localhost:8000
```

Swagger Documentation:

```text
http://localhost:8000/docs
```

---

## Frontend Setup

Navigate to frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run application:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:3000
```

---

## API Endpoint

### Chat

```http
POST /api/chat
```

Request:

```json
{
  "message": "What is FastAPI?"
}
```

Response:

```json
{
  "response": "FastAPI is a modern Python web framework..."
}
```

---

## Architecture

```text
Next.js Frontend
        │
        ▼
FastAPI Backend
        │
        ▼
Chat Service
        │
        ▼
Provider Factory
        │
        ▼
Groq Provider
        │
        ▼
LangChain
        │
        ▼
Groq LLM
```

---

## Future Enhancements

* Streaming responses
* Chat history
* Authentication
* Multi-provider support
* OpenAI integration
* Gemini integration
* OpenRouter integration
* RAG (Document Chat)
* Agents and Tools
* Conversation memory
* Database integration
* Docker deployment
* CI/CD pipeline

---

## Author

Developed by Denim Kumawat.
