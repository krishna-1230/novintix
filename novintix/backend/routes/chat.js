const express = require('express');
const axios = require('axios');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// Chat endpoint
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { message } = req.body;
    const userId = req.user.id;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Send request to webhook
    const webhookUrl = 'http://localhost:5678/webhook/main_agent';
    
    const response = await axios.post(webhookUrl, {
      user_id: userId,
      query: message
    });

    // Return the response from the agent
    res.json({
      response: response.data.response || response.data || 'No response from agent',
      user_id: userId
    });

  } catch (error) {
    console.error('Chat error:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      return res.status(503).json({ 
        error: 'Agent service unavailable',
        message: 'Could not connect to the AI agent. Please ensure the service is running on port 5678.'
      });
    }

    if (error.response) {
      return res.status(error.response.status).json({
        error: 'Agent error',
        message: error.response.data
      });
    }

    res.status(500).json({ 
      error: 'Chat request failed',
      message: error.message
    });
  }
});

module.exports = router;
