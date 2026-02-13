const express = require('express');
const router = express.Router();
const pricingController = require('../controllers/pricingController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.post('/', pricingController.createService);
router.get('/', pricingController.getServices);
router.put('/:id', pricingController.updateService);
router.delete('/:id', pricingController.deleteService);

module.exports = router;
