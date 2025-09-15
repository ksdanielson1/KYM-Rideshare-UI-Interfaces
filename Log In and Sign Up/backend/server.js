const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Environment variables validation
const requiredEnvVars = [
  'GOOGLE_CLIENT_ID',
  'GOOGLE_CLIENT_SECRET',
  'APPLE_TEAM_ID',
  'APPLE_KEY_ID',
  'APPLE_PRIVATE_KEY',
  'APPLE_SERVICE_ID'
];

console.log('🔍 Backend Sanity Check - Environment Variables:');
requiredEnvVars.forEach(envVar => {
  const value = process.env[envVar];
  if (value) {
    console.log(`✅ ${envVar}: ${value.substring(0, 10)}...`);
  } else {
    console.log(`❌ ${envVar}: NOT SET`);
  }
});

// Middleware
app.use(helmet({
  contentSecurityPolicy: false, // Disable CSP for development
  crossOriginEmbedderPolicy: false
}));

app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session cookie configuration
const cookieOptions = {
  httpOnly: true,
  secure: false, // Set to true in production with HTTPS
  sameSite: 'lax',
  maxAge: 24 * 60 * 60 * 1000, // 24 hours
  path: '/'
};

// Health check endpoint
app.get('/health', (req, res) => {
  console.log('✅ Health check requested');
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// CORS is handled globally by the cors middleware above
// All routes will automatically handle OPTIONS requests

// Auth routes
app.post('/auth/register', (req, res) => {
  console.log('📝 Register request:', req.body);
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  // Mock user creation
  const userId = 'user_' + Date.now();
  const sessionToken = 'session_' + Math.random().toString(36).substring(2);

  // Set session cookie
  res.cookie('session_token', sessionToken, cookieOptions);

  res.json({
    user_id: userId,
    session_token: sessionToken,
    user: {
      id: userId,
      email: email,
      persona: null
    },
    requires_verification: false
  });
});

app.post('/auth/login', (req, res) => {
  console.log('🔐 Login request:', req.body);
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  // Mock authentication
  const userId = 'user_' + Date.now();
  const sessionToken = 'session_' + Math.random().toString(36).substring(2);

  // Set session cookie
  res.cookie('session_token', sessionToken, cookieOptions);

  res.json({
    session_token: sessionToken,
    user: {
      id: userId,
      email: email,
      persona: null
    }
  });
});

app.post('/auth/email/magic-link', (req, res) => {
  console.log('✉️ Magic link request:', req.body);
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email required' });
  }

  // Mock magic link sending
  console.log(`📧 Magic link would be sent to: ${email}`);

  res.json({
    message: 'Magic link sent',
    email: email
  });
});

app.post('/auth/exchange', (req, res) => {
  console.log('🔄 Token exchange request:', req.body);
  const { token } = req.body;

  if (!token) {
    return res.status(400).json({ error: 'Token required' });
  }

  // Mock token exchange
  const userId = 'user_' + Date.now();
  const sessionToken = 'session_' + Math.random().toString(36).substring(2);

  // Set session cookie
  res.cookie('session_token', sessionToken, cookieOptions);

  res.json({
    session_token: sessionToken,
    user: {
      id: userId,
      email: 'user@example.com',
      persona: null
    }
  });
});

app.post('/auth/oauth/exchange', (req, res) => {
  console.log('🔗 OAuth exchange request:', req.body);
  const { provider, id_token } = req.body;

  if (!provider || !id_token) {
    return res.status(400).json({ error: 'Provider and id_token required' });
  }

  // Mock OAuth exchange
  const userId = 'user_' + Date.now();
  const sessionToken = 'session_' + Math.random().toString(36).substring(2);

  // Set session cookie
  res.cookie('session_token', sessionToken, cookieOptions);

  res.json({
    session_token: sessionToken,
    user: {
      id: userId,
      email: `${provider}_user@example.com`,
      persona: null
    }
  });
});

app.get('/me', (req, res) => {
  console.log('👤 Me request - checking session');

  // Check for session token in cookie or header
  const sessionToken = req.cookies.session_token || req.headers.authorization?.replace('Bearer ', '');

  if (!sessionToken) {
    return res.status(401).json({ error: 'No session token' });
  }

  // Mock user data
  res.json({
    id: 'user_123',
    email: 'user@example.com',
    persona: null
  });
});

app.patch('/users/:id', (req, res) => {
  console.log('👤 Update user request:', req.params, req.body);

  const { persona } = req.body;
  const userId = req.params.id;

  // Mock user update
  res.json({
    id: userId,
    email: 'user@example.com',
    persona: persona
  });
});

app.post('/users/:id/onboarding', (req, res) => {
  console.log('🎯 Complete onboarding request:', req.params);

  const userId = req.params.id;

  // Mock onboarding completion
  res.json({
    id: userId,
    onboarding_complete: true,
    step: 'complete'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🔐 CORS enabled for: http://localhost:3000`);
  console.log(`🍪 Session cookies: SameSite=Lax, Secure=${process.env.NODE_ENV === 'production'}`);
});