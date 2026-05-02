# 🤖 NeuralChat — AI Chatbot Web App

> Chatbot AI berbasis **FastAPI + Anthropic Claude** dengan antarmuka web minimalis dan elegan.

---

## 🗂️ Struktur Project

```
ai-chatbot/
├── backend/
│   ├── main.py              # FastAPI server & API endpoints
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── index.html           # Halaman utama
│   └── static/
│       ├── css/style.css    # Styling UI
│       └── js/app.js        # Logic frontend
├── .env.example             # Template environment variables
├── .gitignore
└── README.md
```

---

## ⚙️ Cara Install & Jalankan

### 1. Clone repo
```bash
git clone https://github.com/<username>/ai-chatbot.git
cd ai-chatbot
```

### 2. Setup environment
```bash
cp .env.example .env
# Edit .env dan isi ANTHROPIC_API_KEY kamu
```

### 3. Install dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 4. Jalankan server
```bash
python main.py
# Buka http://localhost:8000
```

---

## 🌐 API Endpoints

| Method | Endpoint     | Deskripsi                     |
|--------|-------------|-------------------------------|
| GET    | `/`          | Halaman chatbot (HTML)        |
| GET    | `/api/health`| Status server                 |
| POST   | `/api/chat`  | Kirim pesan ke AI             |

### Contoh request `/api/chat`:
```json
POST /api/chat
{
  "messages": [
    { "role": "user", "content": "Halo, siapa kamu?" }
  ],
  "system_prompt": "You are a helpful assistant."
}
```

---

## 🔑 Environment Variables

| Variable           | Keterangan                    |
|--------------------|-------------------------------|
| `ANTHROPIC_API_KEY`| API key dari console.anthropic.com |

---

## 🚀 Deploy ke Production

### Menggunakan Uvicorn (production)
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

### Menggunakan Docker (opsional)
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY backend/requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

---

## 📄 Lisensi

MIT License — bebas digunakan dan dimodifikasi.
