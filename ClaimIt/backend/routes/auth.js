const router = require('express').Router();
const { register, login, forgotPassword, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/register',       register);
router.post('/login',          login);
router.post('/forgot-password', forgotPassword);
router.get('/me',              protect, getMe);

module.exports = router;