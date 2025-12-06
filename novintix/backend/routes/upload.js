const express = require('express');
const multer = require('multer');
const axios = require('axios');
const FormData = require('form-data');
const { authenticateToken } = require('../middleware/auth');
const path = require('path');
const fs = require('fs');
const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'application/pdf',
      'text/plain',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/csv',
      'application/json',
      'text/markdown'
    ];

    if (allowedTypes.includes(file.mimetype) || file.originalname.endsWith('.md')) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, TXT, DOC, DOCX, MD, CSV, and JSON files are allowed.'));
    }
  }
});

// Upload endpoint
router.post('/', authenticateToken, upload.array('files', 10), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    const userId = req.user.id;
    const uploadedFiles = [];

    // Create a single FormData with all files
    const formData = new FormData();
    
    // Add all files to the form data
    req.files.forEach(file => {
      const fileStream = fs.createReadStream(file.path);
      formData.append('files', fileStream, {
        filename: file.originalname,
        contentType: file.mimetype
      });
    });
    
    // Add collection_name (user ID)
    formData.append('collection_name', userId);

    try {
      console.log(`Uploading ${req.files.length} file(s) for user ${userId} to collection ${userId}`);
      
      // Send all files in one request to document upload endpoint
      const uploadResponse = await axios.post('http://localhost:3300/upload', formData, {
        headers: {
          ...formData.getHeaders()
        },
        timeout: 120000, // 120 second timeout for multiple files
        maxContentLength: Infinity,
        maxBodyLength: Infinity
      });

      console.log('Upload response:', uploadResponse.data);

      // Process response and add file info
      req.files.forEach((file, index) => {
        uploadedFiles.push({
          originalName: file.originalname,
          filename: file.filename,
          size: file.size,
          mimetype: file.mimetype,
          uploadedAt: new Date().toISOString(),
          status: 'success'
        });
        
        // Clean up the local file after successful upload
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
      });

      res.json({
        message: `${req.files.length} file(s) uploaded successfully`,
        files: uploadedFiles,
        user_id: userId,
        collection_name: userId,
        upload_response: uploadResponse.data
      });

    } catch (error) {
      console.error('Upload error:', error.message);
      
      // Clean up files on error
      req.files.forEach(file => {
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
      });

      res.status(500).json({ 
        error: 'Upload failed',
        message: error.response?.data || error.message
      });
    }

  } catch (error) {
    console.error('Upload error:', error);
    
    // Clean up uploaded files on error
    if (req.files) {
      req.files.forEach(file => {
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
      });
    }

    res.status(500).json({ 
      error: 'Upload failed',
      message: error.message
    });
  }
});

// Get uploaded documents for user
router.get('/documents', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id;
    const uploadDir = path.join(__dirname, '../uploads');
    
    if (!fs.existsSync(uploadDir)) {
      return res.json({ documents: [] });
    }

    // In production, you'd query this from a database
    // For now, we'll return a simple response
    res.json({
      message: 'Document list endpoint',
      user_id: userId,
      documents: []
    });

  } catch (error) {
    console.error('Get documents error:', error);
    res.status(500).json({ error: 'Failed to retrieve documents' });
  }
});

module.exports = router;
