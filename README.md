# NOVINTix - AI Document Assistant Ecosystem

A comprehensive AI-powered document assistant system that combines web interfaces, document processing, and automation workflows.

## 🏗️ Project Overview

NOVINTix is an ecosystem of interconnected services that provide end-to-end document intelligence:

- **Web Application** (`novintix/`): User-friendly interface for document upload and AI chat
- **RAG Engine** (`chroma/`): Document processing and retrieval-augmented generation using ChromaDB
- **Automation Workflows** (`n8n-workflows/`): n8n-based workflows for document processing and AI integration

## 🚀 Features

- 🔐 User authentication and authorization
- 📄 Multi-format document upload (PDF, DOCX, TXT, images)
- 💬 ChatGPT-like interface for querying documents
- 🎨 Modern responsive UI with dark mode
- 🤖 AI-powered document analysis and Q&A
- 🔄 Automated document processing workflows
- 📊 Vector database storage with ChromaDB

## 🛠️ Tech Stack

### Web Application (novintix/)
- **Frontend**: Next.js 14, React 19, Tailwind CSS 4
- **Backend**: Node.js, Express, JWT authentication
- **Database**: SQLite (for user data)

### RAG Engine (chroma/)
- **Language**: Python 3.8+
- **Vector DB**: ChromaDB
- **OCR**: Tesseract
- **AI Integration**: Google API, external webhooks

### Automation (n8n-workflows/)
- **Platform**: n8n
- **Integrations**: HTTP, Google Sheets, Slack, and more

## 📋 Prerequisites

- Node.js 18+
- Python 3.8+
- Tesseract OCR
- Git

## 🏃‍♂️ Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/krishna-1230/novintix.git
cd novintix
```

### 2. Set Up RAG Engine (chroma/)
```bash
cd chroma
pip install -r requirements.txt
# Install Tesseract OCR from https://github.com/UB-Mannheim/tesseract/wiki
# Create .env file with GOOGLE_API_KEY
python app.py
```

### 3. Set Up Web Application (novintix/)
```bash
cd ../novintix

# Backend setup
cd backend
npm install
# Update .env if needed
npm run dev

# Frontend setup (new terminal)
cd ../frontend
npm install
npm run dev
```

### 4. Import n8n Workflows
- Import the JSON files from `n8n-workflows/` into your n8n instance
- Configure API keys and endpoints as needed

## 🔧 Configuration

### Environment Variables

Create `.env` files in respective directories:

**chroma/.env**:
```
GOOGLE_API_KEY=your_google_api_key
CHROMA_PERSIST_DIRECTORY=./chroma_db
```

**novintix/backend/.env**:
```
PORT=3001
JWT_SECRET=your-secret-key
NODE_ENV=development
```

## 📁 Project Structure

```
novintix/
├── chroma/                 # RAG engine (Python)
│   ├── app.py             # Main Flask app
│   ├── document_processor.py
│   ├── rag_engine.py
│   ├── chroma_db/         # Vector database
│   └── workflows/         # n8n workflow exports
├── n8n-workflows/         # Automation workflows
│   ├── governance.json
│   ├── RAG.json
│   └── workflow.json
└── novintix/              # Web application
    ├── backend/           # Node.js API server
    │   ├── server.js
    │   ├── routes/
    │   └── package.json
    └── frontend/          # Next.js client
        ├── src/
        ├── package.json
        └── next.config.mjs
```

## 🔗 API Endpoints

### Document Processing
- `POST /upload` - Upload documents to ChromaDB
- `POST /query` - Query documents with AI

### Web App
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/chat` - Send chat queries
- `POST /api/upload` - Upload documents

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For questions or issues:
- Check the individual README files in each subfolder
- Review the API integration guide in `novintix/API_INTEGRATION.md`
- See implementation details in `novintix/IMPLEMENTATION_SUMMARY.md`
