const axios = require('axios');
const config = require('../config');

class NoNameApiClient {
  constructor() {
    this.baseURL = config.nonameBaseUrl;
    this.apiKey = config.nonameApiKey;
    
    this.client = axios.create({
      baseURL: this.baseURL,
      headers: {
        'x-api-key': this.apiKey,
        'Content-Type': 'application/json'
      },
      timeout: 30000
    });

    // Add request interceptor for logging
    this.client.interceptors.request.use(
      (config) => {
        console.log(`Making ${config.method.toUpperCase()} request to: ${config.url}`);
        return config;
      },
      (error) => {
        console.error('Request error:', error);
        return Promise.reject(error);
      }
    );

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => {
        return response;
      },
      (error) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  // Health check
  async checkHealth() {
    try {
      const response = await this.client.get('/health');
      return response.data;
    } catch (error) {
      throw new Error(`Health check failed: ${error.message}`);
    }
  }

  // Get API information
  async getApiInfo() {
    try {
      const response = await this.client.get('/');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get API info: ${error.message}`);
    }
  }

  // Get available issuing programs
  async getIssuingPrograms() {
    try {
      const response = await this.client.get('/issuing/programs');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get issuing programs: ${error.message}`);
    }
  }

  // Sub-account methods
  async getSubAccounts() {
    try {
      const response = await this.client.get('/issuing/sub-accounts');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get sub-accounts: ${error.message}`);
    }
  }

  async createSubAccount(subAccountData) {
    try {
      const response = await this.client.post('/issuing/sub-accounts', subAccountData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to create sub-account: ${error.message}`);
    }
  }

  async getSubAccountById(subAccountId) {
    try {
      const response = await this.client.get(`/issuing/sub-accounts/${subAccountId}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get sub-account: ${error.message}`);
    }
  }

  async getSubAccountTransactions(subAccountId, params = {}) {
    try {
      const response = await this.client.get(`/issuing/sub-accounts/${subAccountId}/transactions`, {
        params
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get sub-account transactions: ${error.message}`);
    }
  }

  async withdrawFromSubAccount(subAccountId, amount, currency = 'USD') {
    try {
      const response = await this.client.post(`/issuing/sub-accounts/${subAccountId}/withdraw`, {
        amount,
        currency
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to withdraw from sub-account: ${error.message}`);
    }
  }

  async depositToSubAccount(subAccountId, amount, currency = 'USD') {
    try {
      const response = await this.client.post(`/issuing/sub-accounts/${subAccountId}/deposit`, {
        amount,
        currency
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to deposit to sub-account: ${error.message}`);
    }
  }

  // Card methods
  async getCards(params = {}) {
    try {
      const response = await this.client.get('/issuing/cards', { params });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get cards: ${error.message}`);
    }
  }

  async getCardById(cardId) {
    try {
      const response = await this.client.get(`/issuing/cards/${cardId}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get card: ${error.message}`);
    }
  }

  async createCard(cardData) {
    try {
      const response = await this.client.post('/issuing/cards', cardData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to create card: ${error.message}`);
    }
  }

  async updateCard(cardId, updateData) {
    try {
      const response = await this.client.patch(`/issuing/cards/${cardId}`, updateData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to update card: ${error.message}`);
    }
  }

  async deleteCard(cardId) {
    try {
      const response = await this.client.delete(`/issuing/cards/${cardId}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to delete card: ${error.message}`);
    }
  }

  async getCardSensitiveData(cardId) {
    try {
      const response = await this.client.get(`/issuing/cards/${cardId}/sensitive`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get card sensitive data: ${error.message}`);
    }
  }

  async freezeCard(cardId) {
    try {
      const response = await this.client.put(`/issuing/cards/${cardId}/freeze`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to freeze card: ${error.message}`);
    }
  }

  async unfreezeCard(cardId) {
    try {
      const response = await this.client.put(`/issuing/cards/${cardId}/unfreeze`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to unfreeze card: ${error.message}`);
    }
  }

  async getCardTransactions(cardId, params = {}) {
    try {
      const response = await this.client.get(`/issuing/cards/${cardId}/transactions`, {
        params
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get card transactions: ${error.message}`);
    }
  }

  async updateCardSpendingLimits(cardId, limits) {
    try {
      const response = await this.client.put(`/issuing/cards/${cardId}/limits`, limits);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to update card spending limits: ${error.message}`);
    }
  }

  async depositToCard(cardId, amount, currency = 'USD') {
    try {
      const response = await this.client.post(`/issuing/cards/${cardId}/deposit`, {
        amount,
        currency
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to deposit to card: ${error.message}`);
    }
  }

  async withdrawFromCard(cardId, amount, currency = 'USD') {
    try {
      const response = await this.client.post(`/issuing/cards/${cardId}/withdraw`, {
        amount,
        currency
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to withdraw from card: ${error.message}`);
    }
  }

  async createBalanceCard(cardData) {
    try {
      const response = await this.client.post('/issuing/cards/balance', cardData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to create balance card: ${error.message}`);
    }
  }

  async createPrepaidCard(cardData) {
    try {
      const response = await this.client.post('/issuing/cards/prepaid', cardData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to create prepaid card: ${error.message}`);
    }
  }
}

module.exports = NoNameApiClient;
