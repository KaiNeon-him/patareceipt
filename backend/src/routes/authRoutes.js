const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');
const { register, login, refresh, logout, me, verifyEmail } = require('../controllers/authController');

router.post('/register', validate(schemas.register), register);
router.post('/login', validate(schemas.login), login);
router.post('/refresh', validate(schemas.refresh || schemas.login), refresh);
router.post('/logout', authenticate, logout);
router.get('/me', authenticate, me);
router.get('/verify-email/:token', verifyEmail);

module.exports = router;