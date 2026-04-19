const express = require('express');
const router = express.Router();
const controller = require('../controllers/reviewController');

router.post('/', controller.addReview);
router.get('/:productId', controller.getReviewsByProduct);


module.exports = router;
