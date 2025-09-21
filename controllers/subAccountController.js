const NoNameApiClient = require('../services/nonameApiClient');
const Joi = require('joi');

const apiClient = new NoNameApiClient();

// Note: Validation schemas are based on NoName Cards API documentation
// https://docs.noname.cards/reference/post_api-issuing-sub-accounts

// Validation schemas - based on NoName Cards API documentation
const createSubAccountSchema = Joi.object({
  program_id: Joi.string().required(),
  nick_name: Joi.string().required()
  // According to NoName Cards API docs, program_id and nick_name are required
  // Additional fields may be supported but not documented
});

const transactionParamsSchema = Joi.object({
  limit: Joi.number().integer().min(1).max(100).optional(),
  offset: Joi.number().integer().min(0).optional(),
  start_date: Joi.date().iso().optional(),
  end_date: Joi.date().iso().optional(),
  type: Joi.string().optional()
});

const amountSchema = Joi.object({
  amount: Joi.number().positive().required(),
  currency: Joi.string().length(3).uppercase().default('USD')
});

class SubAccountController {
  // Get all sub-accounts
  async getSubAccounts(req, res) {
    try {
      const subAccounts = await apiClient.getSubAccounts();
      res.json({
        success: true,
        data: subAccounts
      });
    } catch (error) {
      console.error('Error getting sub-accounts:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Create a new sub-account
  async createSubAccount(req, res) {
    try {
      // Validate request body
      const { error, value } = createSubAccountSchema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          error: 'Validation error',
          details: error.details.map(detail => detail.message)
        });
      }

      const subAccount = await apiClient.createSubAccount(value);
      res.status(201).json({
        success: true,
        data: subAccount.data // Извлекаем данные из вложенной структуры
      });
    } catch (error) {
      console.error('Error creating sub-account:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Get sub-account by ID
  async getSubAccountById(req, res) {
    try {
      const { subAccountId } = req.params;
      
      if (!subAccountId) {
        return res.status(400).json({
          success: false,
          error: 'Sub-account ID is required'
        });
      }

      const subAccount = await apiClient.getSubAccountById(subAccountId);
      res.json({
        success: true,
        data: subAccount
      });
    } catch (error) {
      console.error('Error getting sub-account:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Get sub-account transactions
  async getSubAccountTransactions(req, res) {
    try {
      const { subAccountId } = req.params;
      
      if (!subAccountId) {
        return res.status(400).json({
          success: false,
          error: 'Sub-account ID is required'
        });
      }

      // Validate query parameters
      const { error, value } = transactionParamsSchema.validate(req.query);
      if (error) {
        return res.status(400).json({
          success: false,
          error: 'Validation error',
          details: error.details.map(detail => detail.message)
        });
      }

      const transactions = await apiClient.getSubAccountTransactions(subAccountId, value);
      res.json({
        success: true,
        data: transactions
      });
    } catch (error) {
      console.error('Error getting sub-account transactions:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Withdraw funds from sub-account
  async withdrawFromSubAccount(req, res) {
    try {
      const { subAccountId } = req.params;
      
      if (!subAccountId) {
        return res.status(400).json({
          success: false,
          error: 'Sub-account ID is required'
        });
      }

      // Validate request body
      const { error, value } = amountSchema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          error: 'Validation error',
          details: error.details.map(detail => detail.message)
        });
      }

      const result = await apiClient.withdrawFromSubAccount(
        subAccountId, 
        value.amount, 
        value.currency
      );
      
      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      console.error('Error withdrawing from sub-account:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Deposit funds to sub-account
  async depositToSubAccount(req, res) {
    try {
      const { subAccountId } = req.params;
      
      if (!subAccountId) {
        return res.status(400).json({
          success: false,
          error: 'Sub-account ID is required'
        });
      }

      // Validate request body
      const { error, value } = amountSchema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          error: 'Validation error',
          details: error.details.map(detail => detail.message)
        });
      }

      const result = await apiClient.depositToSubAccount(
        subAccountId, 
        value.amount, 
        value.currency
      );
      
      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      console.error('Error depositing to sub-account:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = new SubAccountController();
