const express = require('express');
const router = express.Router();
const subAccountController = require('../controllers/subAccountController');

// Sub-account routes
router.get('/', subAccountController.getSubAccounts);
router.post('/', subAccountController.createSubAccount);
router.get('/:subAccountId', subAccountController.getSubAccountById);
router.get('/:subAccountId/transactions', subAccountController.getSubAccountTransactions);
router.post('/:subAccountId/withdraw', subAccountController.withdrawFromSubAccount);
router.post('/:subAccountId/deposit', subAccountController.depositToSubAccount);

module.exports = router;
