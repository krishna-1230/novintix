# NOVINTix - AI Document Assistant

A ChatGPT-like interface for uploading documents and asking questions using AI.

## Features

- 🔐 **Authentication**: User registration and login with JWT
- 💬 **Chat Interface**: ChatGPT-like UI for asking questions
- 📄 **Document Upload**: Upload PDFs, text files, docs, and more
- 🎨 **Modern UI**: Built with Next.js 14 and Tailwind CSS 4
- 🚀 **API Integration**: Connects to external webhook for AI responses

## Tech Stack

### Frontend
- Next.js 14 (App Router)
- React 19
- Tailwind CSS 4
- Context API for state management

### Backend
- Node.js & Express
- JWT Authentication
- Multer for file uploads
- Axios for HTTP requests

## Getting Started

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies (already done):
```bash
npm install
```

3. Update `.env` file if needed:
```
PORT=3001
JWT_SECRET=your-secret-key-change-this-in-production
NODE_ENV=development
```

4. Start the backend server:
```bash
npm run dev
```

Backend will run on `http://localhost:3001`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

### Chat
- `POST /api/chat` - Send message to AI agent (requires token)
  - Forwards to: `http://localhost:5678/webhook-test/main_agent`
  - Body: `{ "user_id": "<user_id>", "query": "<message>" }`

### Upload
- `POST /api/upload` - Upload documents (requires token)
  - Accepts multiple files
  - Supported formats: PDF, TXT, DOC, DOCX, MD, CSV, JSON
  - **Note**: Document upload endpoint needs to be configured

## Configuration

### Document Upload Endpoint

To enable document uploading to your service, update the `routes/upload.js` file:

```javascript
// Uncomment and replace with your actual endpoint
const uploadResponse = await axios.post('YOUR_UPLOAD_ENDPOINT_HERE', formData, {
  headers: {
    ...formData.getHeaders()
  },
  timeout: 60000
});
```

The upload will send:
- `file`: The file content
- `user_id`: The authenticated user's ID

### Chat Agent Endpoint

Currently configured to send queries to:
`http://localhost:5678/webhook-test/main_agent`

Payload format:
```json
{
  "user_id": "user_id_here",
  "query": "user's question"
}
```

## Usage

1. **Sign Up**: Create an account at `/signup`
2. **Login**: Sign in at `/login`
3. **Upload Documents**: Go to `/documents` and upload your files
4. **Chat**: Navigate to `/chat` and ask questions about your documents

## Notes

- User data is stored in-memory (use a database in production)
- Uploaded files are stored in `backend/uploads/` directory
- JWT tokens expire after 7 days
- Make sure the AI agent service is running on port 5678

## Development

### Backend
```bash
cd backend
npm run dev  # Uses nodemon for auto-reload
```

### Frontend
```bash
cd frontend
npm run dev  # Next.js development server
```

## Security Notes

⚠️ **For Production**:
- Replace JWT_SECRET with a strong, random secret
- Implement proper database (MongoDB, PostgreSQL, etc.)
- Add rate limiting
- Implement file size and type validation
- Add HTTPS
- Sanitize user inputs
- Add proper error logging
- Implement refresh tokens
