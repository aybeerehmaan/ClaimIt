const router = require('express').Router();
const { multerUpload, updateProfile, updatePassword, uploadAvatar } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.put('/profile',  updateProfile);
router.put('/password', updatePassword);
router.post('/avatar', (req, res, next) => {
  multerUpload(req, res, err => {
    if (err) return res.status(400).json({ success: false, message: err.message });
    next();
  });
}, uploadAvatar);

module.exports = router;