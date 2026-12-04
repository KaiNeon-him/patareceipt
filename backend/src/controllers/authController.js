const User = require('../models/User');
const RefreshToken = require('../models/RefreshToken');
const jwt = require('jsonwebtoken');
const jwtConfig = require('../config/jwt');

const generateTokens = (userId, email) => {
  const accessToken = jwt.sign(
    { userId, email },
    jwtConfig.secret,
    { expiresIn: jwtConfig.expiresIn, algorithm: jwtConfig.algorithm }
  );
  return { accessToken };
};

const register = async (req, res) => {
  try {
    const { email, password, businessName, defaultCurrency } = req.body;
    const existing = await User.findByEmail(email);
    if (existing) {
      return res.status(409).json({ error: 'Email already registered' });
    }
    const user = await User.create({ email, password, businessName, defaultCurrency });
    const { accessToken } = generateTokens(user.user_id, user.email);
    const refreshToken = await RefreshToken.create(user.user_id);
    res.status(201).json({
      accessToken,
      refreshToken,
      user: { userId: user.user_id, email: user.email, businessName: user.business_name, defaultCurrency: user.default_currency },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Registration failed' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const valid = await User.comparePassword(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const { accessToken } = generateTokens(user.user_id, user.email);
    const refreshToken = await RefreshToken.create(user.user_id);
    res.json({
      accessToken,
      refreshToken,
      user: { userId: user.user_id, email: user.email, businessName: user.business_name, defaultCurrency: user.default_currency },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Login failed' });
  }
};

const refresh = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(401).json({ error: 'Refresh token required' });
    }
    const stored = await RefreshToken.findByToken(refreshToken);
    if (!stored) {
      return res.status(401).json({ error: 'Invalid or revoked refresh token' });
    }
    await RefreshToken.revoke(refreshToken);
    const { accessToken } = generateTokens(stored.user_id, stored.email);
    const newRefreshToken = await RefreshToken.create(stored.user_id);
    res.json({ accessToken, refreshToken: newRefreshToken });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Token refresh failed' });
  }
};

const logout = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (refreshToken) {
      await RefreshToken.revoke(refreshToken);
    }
    res.json({ message: 'Logged out' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Logout failed' });
  }
};

const me = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user: { userId: user.user_id, email: user.email, businessName: user.business_name, defaultCurrency: user.default_currency, emailVerified: user.email_verified } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
};

const verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;
    const user = await User.verifyEmail(token);
    if (!user) {
      return res.status(400).json({ error: 'Invalid or expired verification token' });
    }
    res.json({ message: 'Email verified successfully', user: { userId: user.user_id, email: user.email, emailVerified: user.email_verified } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Email verification failed' });
  }
};

module.exports = { register, login, refresh, logout, me, verifyEmail };