const express = require('express');
const router = express.Router();
const cardController = require('../controllers/cardController');

// Card routes
router.get('/', cardController.getCards);
router.post('/', cardController.createCard);
router.get('/:cardId', cardController.getCardById);
router.patch('/:cardId', cardController.updateCard);
router.delete('/:cardId', cardController.deleteCard);
router.get('/:cardId/sensitive', cardController.getCardSensitiveData);
router.put('/:cardId/freeze', cardController.freezeCard);
router.put('/:cardId/unfreeze', cardController.unfreezeCard);
router.get('/:cardId/transactions', cardController.getCardTransactions);
router.put('/:cardId/limits', cardController.updateCardSpendingLimits);
router.post('/:cardId/deposit', cardController.depositToCard);
router.post('/:cardId/withdraw', cardController.withdrawFromCard);

// Special card creation routes
router.post('/balance', cardController.createBalanceCard);
router.post('/prepaid', cardController.createPrepaidCard);

module.exports = router;
