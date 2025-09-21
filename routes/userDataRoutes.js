const express = require('express');
const router = express.Router();
const userDataController = require('../controllers/userDataController');

// User Data routes
router.get('/', userDataController.getAllUserData);
router.post('/', userDataController.createUserData);
router.get('/:id', userDataController.getUserDataById);
router.get('/tg/:tgId', userDataController.getUserDataByTgId);
router.patch('/tg/:tgId', userDataController.updateUserDataByTgId);
router.delete('/tg/:tgId', userDataController.deleteUserDataByTgId);

module.exports = router;
