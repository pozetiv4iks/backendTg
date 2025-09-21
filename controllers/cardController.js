const NoNameApiClient = require('../services/nonameApiClient');
const Joi = require('joi');

const apiClient = new NoNameApiClient();

// Note: Validation schemas are based on NoName Cards API documentation
// https://docs.noname.cards/reference

// Validation schemas - based on NoName Cards API documentation
const createCardSchema = Joi.object({
  program_id: Joi.string().required(),
  sub_account_id: Joi.string().required(),
  card_name: Joi.string().required(),
  email: Joi.string().email().optional().allow('')
  // According to NoName Cards API docs, program_id, sub_account_id, card_name are required
  // email is optional and can be empty
});

const updateCardSchema = Joi.object({
  name: Joi.string().optional(),
  description: Joi.string().optional(),
  spending_limits: Joi.object({
    daily: Joi.number().positive().optional(),
    monthly: Joi.number().positive().optional(),
    yearly: Joi.number().positive().optional()
  }).optional(),
  metadata: Joi.object().optional()
});

const spendingLimitsSchema = Joi.object({
  daily: Joi.number().positive().optional(),
  monthly: Joi.number().positive().optional(),
  yearly: Joi.number().positive().optional()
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

const cardParamsSchema = Joi.object({
  limit: Joi.number().integer().min(1).max(100).optional(),
  offset: Joi.number().integer().min(0).optional(),
  sub_account_id: Joi.string().optional(),
  status: Joi.string().optional(),
  program_id: Joi.string().optional()
});

class CardController {
  // Get all cards
  async getCards(req, res) {
    try {
      // Validate query parameters
      const { error, value } = cardParamsSchema.validate(req.query);
      if (error) {
        return res.status(400).json({
          success: false,
          error: 'Validation error',
          details: error.details.map(detail => detail.message)
        });
      }

      const cards = await apiClient.getCards(value);
      res.json({
        success: true,
        data: cards
      });
    } catch (error) {
      console.error('Error getting cards:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Get card by ID
  async getCardById(req, res) {
    try {
      const { cardId } = req.params;
      
      if (!cardId) {
        return res.status(400).json({
          success: false,
          error: 'Card ID is required'
        });
      }

      const card = await apiClient.getCardById(cardId);
      res.json({
        success: true,
        data: card
      });
    } catch (error) {
      console.error('Error getting card:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Create a new card
  async createCard(req, res) {
    try {
      // Validate request body
      const { error, value } = createCardSchema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          error: 'Validation error',
          details: error.details.map(detail => detail.message)
        });
      }

      const card = await apiClient.createCard(value);
      res.status(201).json({
        success: true,
        data: card
      });
    } catch (error) {
      console.error('Error creating card:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Update card
  async updateCard(req, res) {
    try {
      const { cardId } = req.params;
      
      if (!cardId) {
        return res.status(400).json({
          success: false,
          error: 'Card ID is required'
        });
      }

      // Validate request body
      const { error, value } = updateCardSchema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          error: 'Validation error',
          details: error.details.map(detail => detail.message)
        });
      }

      const card = await apiClient.updateCard(cardId, value);
      res.json({
        success: true,
        data: card
      });
    } catch (error) {
      console.error('Error updating card:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Delete card
  async deleteCard(req, res) {
    try {
      const { cardId } = req.params;
      
      if (!cardId) {
        return res.status(400).json({
          success: false,
          error: 'Card ID is required'
        });
      }

      const result = await apiClient.deleteCard(cardId);
      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      console.error('Error deleting card:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Get card sensitive data
  async getCardSensitiveData(req, res) {
    try {
      const { cardId } = req.params;
      
      if (!cardId) {
        return res.status(400).json({
          success: false,
          error: 'Card ID is required'
        });
      }

      const sensitiveData = await apiClient.getCardSensitiveData(cardId);
      res.json({
        success: true,
        data: sensitiveData
      });
    } catch (error) {
      console.error('Error getting card sensitive data:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Freeze card
  async freezeCard(req, res) {
    try {
      const { cardId } = req.params;
      
      if (!cardId) {
        return res.status(400).json({
          success: false,
          error: 'Card ID is required'
        });
      }

      const result = await apiClient.freezeCard(cardId);
      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      console.error('Error freezing card:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Unfreeze card
  async unfreezeCard(req, res) {
    try {
      const { cardId } = req.params;
      
      if (!cardId) {
        return res.status(400).json({
          success: false,
          error: 'Card ID is required'
        });
      }

      const result = await apiClient.unfreezeCard(cardId);
      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      console.error('Error unfreezing card:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Get card transactions
  async getCardTransactions(req, res) {
    try {
      const { cardId } = req.params;
      
      if (!cardId) {
        return res.status(400).json({
          success: false,
          error: 'Card ID is required'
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

      const transactions = await apiClient.getCardTransactions(cardId, value);
      res.json({
        success: true,
        data: transactions
      });
    } catch (error) {
      console.error('Error getting card transactions:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Update card spending limits
  async updateCardSpendingLimits(req, res) {
    try {
      const { cardId } = req.params;
      
      if (!cardId) {
        return res.status(400).json({
          success: false,
          error: 'Card ID is required'
        });
      }

      // Validate request body
      const { error, value } = spendingLimitsSchema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          error: 'Validation error',
          details: error.details.map(detail => detail.message)
        });
      }

      const result = await apiClient.updateCardSpendingLimits(cardId, value);
      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      console.error('Error updating card spending limits:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Deposit to card
  async depositToCard(req, res) {
    try {
      const { cardId } = req.params;
      
      if (!cardId) {
        return res.status(400).json({
          success: false,
          error: 'Card ID is required'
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

      const result = await apiClient.depositToCard(
        cardId, 
        value.amount, 
        value.currency
      );
      
      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      console.error('Error depositing to card:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Withdraw from card
  async withdrawFromCard(req, res) {
    try {
      const { cardId } = req.params;
      
      if (!cardId) {
        return res.status(400).json({
          success: false,
          error: 'Card ID is required'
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

      const result = await apiClient.withdrawFromCard(
        cardId, 
        value.amount, 
        value.currency
      );
      
      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      console.error('Error withdrawing from card:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Create balance card
  async createBalanceCard(req, res) {
    try {
      // Validate request body
      const { error, value } = createCardSchema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          error: 'Validation error',
          details: error.details.map(detail => detail.message)
        });
      }

      const card = await apiClient.createBalanceCard(value);
      res.status(201).json({
        success: true,
        data: card
      });
    } catch (error) {
      console.error('Error creating balance card:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Create prepaid card
  async createPrepaidCard(req, res) {
    try {
      // Validate request body
      const { error, value } = createCardSchema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          error: 'Validation error',
          details: error.details.map(detail => detail.message)
        });
      }

      const card = await apiClient.createPrepaidCard(value);
      res.status(201).json({
        success: true,
        data: card
      });
    } catch (error) {
      console.error('Error creating prepaid card:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = new CardController();
