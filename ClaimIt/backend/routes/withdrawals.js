const router = require('express').Router();
const { create, getAll, getAnalytics, deleteOne } = require('../controllers/withdrawalController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.route('/').post(create).get(getAll);
router.get('/analytics', getAnalytics);
router.delete('/:id', deleteOne);

module.exports = router;