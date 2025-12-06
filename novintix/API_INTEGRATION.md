# API Integration Guide

## Document Upload Endpoint

The backend now integrates with your document upload service at `http://0.0.0.3300/upload`

### Request Format

**Endpoint**: `http://0.0.0.3300/upload`  
**Method**: POST  
**Content-Type**: multipart/form-data

### Body Parameters

```
files: <file data>
collection_name: <string> (user's ID/UUID - automatically set to authenticated user's ID)
```

### How It Works

1. User uploads files through the frontend
2. Files are sent to backend at `http://localhost:3001/api/upload` with JWT token
3. Backend extracts user ID from JWT token
4. Backend forwards files to `http://0.0.0.3300/upload` with:
   - `files`: The uploaded file(s)
   - `collection_name`: The user's ID (used as collection identifier)
5. Files are cleaned up from local storage after successful upload

### Example Flow

```javascript
// Frontend sends to backend
POST http://localhost:3001/api/upload
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data

files: document.pdf

// Backend extracts user_id from token and forwards to
POST http://0.0.0.3300/upload
Content-Type: multipart/form-data

files: document.pdf
collection_name: "1733567890123" // user's ID
```

---

## Chat/Query Endpoint

### Current Configuration

**Endpoint**: `http://localhost:5678/webhook-test/main_agent`  
**Method**: POST  
**Content-Type**: application/json

### Request Body

```json
{
  "user_id": "string",
  "query": "string"
}
```

### Example Request

```bash
curl -X POST http://localhost:5678/webhook-test/main_agent \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": "user_12345",
    "query": "What is the main topic of the uploaded document?"
  }'
```

### Expected Response

The response should contain the AI's answer. The backend expects:

```json
{
  "response": "string"
}
```

Or it will use the entire response body as the answer.

### Testing

You can test the chat endpoint using Postman or curl:

```bash
# 1. First login to get a token
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'

# 2. Use the token to send a chat message
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "message": "What is in my documents?"
  }'
```

---

## File Upload Testing

### Using Postman

1. Create a new POST request to `http://localhost:3001/api/upload`
2. Add Authorization header: `Bearer YOUR_TOKEN_HERE`
3. In Body tab, select "form-data"
4. Add key "files" with type "File" and select multiple files
5. Send the request

### Using curl

```bash
curl -X POST http://localhost:3001/api/upload \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -F "files=@/path/to/document1.pdf" \
  -F "files=@/path/to/document2.txt"
```

---

## Authentication Flow

### 1. Register User

```bash
POST http://localhost:3001/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response**:
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "1234567890",
    "email": "john@example.com",
    "name": "John Doe"
  }
}
```

### 2. Login

```bash
POST http://localhost:3001/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response**:
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "1234567890",
    "email": "john@example.com",
    "name": "John Doe"
  }
}
```

### 3. Use Token in Requests

Add to headers:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Error Handling

### Authentication Errors

- **401 Unauthorized**: No token provided or token missing
- **403 Forbidden**: Invalid or expired token
- **400 Bad Request**: Missing required fields

### File Upload Errors

- **400 Bad Request**: No files provided or invalid file type
- **500 Internal Server Error**: Upload processing failed

### Chat Errors

- **503 Service Unavailable**: Agent service not running
- **500 Internal Server Error**: Agent returned error or timeout

---

## Next Steps

1. **Provide Document Upload Endpoint**: Share your endpoint URL for document uploads
2. **Test Chat Endpoint**: Ensure `http://localhost:5678/webhook-test/main_agent` is running
3. **Configure Database**: Replace in-memory storage with proper database
4. **Add Logging**: Implement proper logging for production
