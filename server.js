require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const rateLimit = require('express-rate-limit');
const Anthropic = require('@anthropic-ai/sdk');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  message: 'Too many requests from this IP, please try again later.'
});

app.use('/api/', limiter);

// Store chat sessions in memory (for production, use Redis or database)
const chatSessions = new Map();

// API Routes
app.post('/api/chat', async (req, res) => {
  try {
    const { message, sessionId, model = 'claude-3-5-sonnet-20241022' } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Get or create session
    let session = chatSessions.get(sessionId) || [];
    
    // Add user message to session
    session.push({ role: 'user', content: message });

    // Create messages array for Claude
    const messages = session.map(msg => ({
      role: msg.role,
      content: msg.content
    }));

    console.log('Sending request to Claude API...');
    
    // Call Claude API
    const response = await anthropic.messages.create({
      model: model,
      max_tokens: 4000,
      messages: messages,
      system: "You are Claude, a helpful AI assistant. Respond in a friendly and helpful manner. Use markdown formatting when appropriate."
    });

    // Extract assistant's response
    const assistantMessage = response.content[0].text;
    
    // Add assistant response to session
    session.push({ role: 'assistant', content: assistantMessage });
    
    // Store updated session
    chatSessions.set(sessionId, session);

    // Send response
    res.json({
      message: assistantMessage,
      sessionId: sessionId,
      usage: response.usage
    });

  } catch (error) {
    console.error('Error:', error);
    
    if (error.message?.includes('api_key')) {
      return res.status(401).json({ 
        error: 'Invalid API key. Please check your Anthropic API key in .env file.' 
      });
    }
    
    res.status(500).json({ 
      error: 'An error occurred while processing your request.',
      details: error.message 
    });
  }
});

// Get chat history
app.get('/api/chat/:sessionId', (req, res) => {
  const { sessionId } = req.params;
  const session = chatSessions.get(sessionId) || [];
  res.json({ messages: session });
});

// Create new chat session
app.post('/api/session', (req, res) => {
  const sessionId = uuidv4();
  chatSessions.set(sessionId, []);
  res.json({ sessionId });
});

// Clear chat session
app.delete('/api/session/:sessionId', (req, res) => {
  const { sessionId } = req.params;
  chatSessions.delete(sessionId);
  res.json({ success: true });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    apiKeyConfigured: !!process.env.ANTHROPIC_API_KEY
  });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🚀 Claude Chat App is running!`);
  console.log(`📡 Server: http://localhost:${PORT}`);
  console.log(`🔑 API Key: ${process.env.ANTHROPIC_API_KEY ? 'Configured ✓' : 'Not configured ✗'}`);
  console.log(`\n💡 Open http://localhost:${PORT} in your browser to start chatting!\n`);
});