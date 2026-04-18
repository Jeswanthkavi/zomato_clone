const router = require('express').Router();
const { getByRestaurant } = require('../controllers/menuController');
router.get('/:restaurantId', getByRestaurant);
module.exports = router;