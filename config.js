require('dotenv').config();

module.exports = {
  nonameApiKey: process.env.NONAME_API_KEY || 'nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4',
  nonameBaseUrl: process.env.NONAME_BASE_URL || 'https://sandbox.noname.rest/api',
  port: process.env.PORT || 3001,
  nodeEnv: process.env.NODE_ENV || 'development'
};
