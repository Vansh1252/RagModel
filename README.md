# RagModel

A full-stack **Retrieval-Augmented Generation (RAG)** chatbot built using **React, Node.js, TypeScript, OpenAI, Pinecone, PostgreSQL, and WebSockets**.

The project allows users to upload documents, index them into a vector database, and chat with an AI assistant that answers questions using the uploaded knowledge base.

---

# ✨ Features

## User Features

- User Registration & Login
- JWT Authentication
- Real-time AI Chat with streamed answers
- Conversation History
- Markdown Response Rendering
- Source References
- WebSocket-based Communication

---

## Admin Features

- Admin Login
- Document Upload
- PDF/Text Ingestion
- Automatic Chunking
- Embedding Generation
- Pinecone Vector Storage
- Analytics Dashboard
- Feedback Management

---

## RAG Pipeline

The backend includes a complete Retrieval-Augmented Generation workflow:

- Document Upload
- Text Extraction
- Smart Chunking
- Embedding Generation
- Pinecone Vector Search
- Hybrid Search
- Prompt Building
- OpenAI Response Generation

---

# 🏗 Project Structure

```
RagModel
│
├── backend
│   ├── src
│   │   ├── modules
│   │   │   ├── auth
│   │   │   ├── admin
│   │   │   ├── analytics
│   │   │   ├── chat
│   │   │   ├── feedback
│   │   │   ├── ingestion
│   │   │   └── rag
│   │   ├── db
│   │   ├── config
│   │   └── websocket
│   │
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── router
│   │   └── store
│   │
│   └── package.json
│
└── README.md
```

---

# 🛠 Tech Stack

## Frontend

- React
- TypeScript
- Vite
- React Router
- Zustand
- Axios
- React Markdown

---

## Backend

- Node.js
- Express
- TypeScript
- WebSocket (ws)
- Drizzle ORM
- PostgreSQL
- JWT Authentication
- Multer
- Zod

---

## AI & RAG

- OpenAI
- Pinecone Vector Database
- Hybrid Search
- Semantic Search
- Prompt Engineering

---

# 🗄 Database

- PostgreSQL
- Drizzle ORM
- Drizzle Migrations

Main Tables:

- Users
- Sessions
- Conversations
- Messages
- Documents
- Analytics

---

# 📦 Installation

## Clone Repository

```bash
git clone <repository-url>

cd RagModel
```

---

# Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file using `.env.example`. You need a PostgreSQL database, an OpenAI key and a Pinecone index with 1024 dimensions and the cosine metric.

Run database migrations:

```bash
npm run db:run
```

Start the backend:

```bash
npm run dev
```

Documents are shared by all users, so only admins can upload them. To make an admin, register the account in the app, then run:

```bash
npm run make-admin -- you@example.com
```

Log in again afterwards to get admin access.

---

# Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

# ⚙ Environment Variables

Example backend configuration:

```env
PORT=5000
DATABASE_URL=
JWT_ACCESS_SECRET=     # at least 32 characters
JWT_REFRESH_SECRET=    # at least 32 characters, different from the one above
OPENAI_API_KEY=
PINECONE_API_KEY=
PINECONE_INDEX=
# CLIENT_ORIGIN=https://app.example.com   (only when the frontend is on another domain)
```

See `backend/.env.example` for every option. For the frontend, copy `frontend/.env.example` to `frontend/.env`.

---

# 🚀 Available Scripts

## Backend

```bash
npm run dev
```

Development server

```bash
npm run build
```

Build project

```bash
npm start
```

Run production build

```bash
npm test
```

Run the tests

```bash
npm run db:studio
```

Open Drizzle Studio

```bash
npm run db:run
```

Apply the SQL migrations in `src/db/migrations`

```bash
npm run make-admin -- you@example.com
```

Give a registered account admin access

---

## Frontend

```bash
npm run dev
```

Start Vite server

```bash
npm run build
```

Production build

```bash
npm run preview
```

Preview production build

```bash
npm run lint
```

Run ESLint

---

# 🔄 RAG Workflow

```
Upload Document
        │
        ▼
Extract Text
        │
        ▼
Chunk Document
        │
        ▼
Generate Embeddings
        │
        ▼
Store in Pinecone
        │
        ▼
User Query
        │
        ▼
Hybrid Search
        │
        ▼
Retrieve Relevant Chunks
        │
        ▼
Build Prompt
        │
        ▼
OpenAI
        │
        ▼
Response with Sources
```

---

# 📡 API Modules

- Authentication
- Admin
- Chat
- Document Ingestion
- RAG Search
- Feedback
- Analytics

---

# 🔐 Authentication

The application uses:

- JWT Authentication
- Password Hashing (bcrypt)
- Role-Based Access Control
- Protected Routes

---

# 📁 Supported Document Types

- PDF
- Plain Text

(The ingestion pipeline can be extended to support DOCX, Markdown, HTML, and additional formats.)

---

# 📈 Future Improvements

- Multi-Document Collections
- Citation Highlighting
- OCR Support
- Image Understanding
- Multi-LLM Support
- Redis Caching
- Docker Deployment
- Kubernetes Deployment

---

# 👨‍💻 Developed With

- React
- TypeScript
- Node.js
- Express
- PostgreSQL
- Drizzle ORM
- OpenAI API
- Pinecone
- WebSockets

---

# 📄 License

This project is intended for educational and learning purposes. Add an appropriate open-source license (such as MIT) if you plan to distribute or publish it publicly.