const express = require('express');
const router = express.Router();
const subAccountRoutes = require('./subAccountRoutes');
const cardRoutes = require('./cardRoutes');
const userRoutes = require('./userRoutes');
const userDataRoutes = require('./userDataRoutes');
const NoNameApiClient = require('../services/nonameApiClient');

const apiClient = new NoNameApiClient();

// Health check endpoint
router.get('/health', async (req, res) => {
  try {
    const health = await apiClient.checkHealth();
    res.json({
      success: true,
      data: health,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// API info endpoint
router.get('/info', async (req, res) => {
  try {
    const info = await apiClient.getApiInfo();
    res.json({
      success: true,
      data: info
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get available issuing programs
router.get('/issuing/programs', async (req, res) => {
  try {
    const programs = await apiClient.getIssuingPrograms();
    res.json({
      success: true,
      data: programs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Mount user routes
router.use('/users', userRoutes);

// Mount user data routes
router.use('/user-data', userDataRoutes);

// Mount sub-account routes under /issuing
router.use('/issuing/sub-accounts', subAccountRoutes);

// Mount card routes under /issuing
router.use('/issuing/cards', cardRoutes);

module.exports = router;
