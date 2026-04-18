const router = require('express').Router();
const { validate } = require('../controllers/couponController');
router.post('/validate', validate);
module.exports = router;