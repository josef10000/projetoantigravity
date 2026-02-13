const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.get('/', transactionController.getTransactions);
router.post('/', transactionController.addTransaction);
router.get('/dashboard', transactionController.getDashboardStats); // Specific route needs to be before /:id if conflicting (here it's fine)
router.delete('/:id', transactionController.deleteTransaction);

module.exports = router;
