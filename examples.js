// NoName Cards API - Примеры использования
// Запуск: node examples.js

const axios = require('axios');

// Конфигурация
const BASE_URL = 'http://localhost:3001/api';
const API_KEY = 'nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4';

// Создаем axios instance с базовой конфигурацией
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'x-api-key': API_KEY,
    'Content-Type': 'application/json'
  }
});

// Функция для обработки ошибок
const handleError = (error) => {
  console.error('Error:', error.response?.data || error.message);
};

// 1. Health & Info Endpoints
async function testHealthEndpoints() {
  console.log('\n=== Health & Info Endpoints ===');
  
  try {
    // Health Check
    const health = await api.get('/health');
    console.log('Health Check:', health.data);
    
    // API Info
    const info = await api.get('/info');
    console.log('API Info:', info.data);
    
    // Issuing Programs
    const programs = await api.get('/issuing/programs');
    console.log('Issuing Programs:', programs.data);
    
  } catch (error) {
    handleError(error);
  }
}

// 2. Sub-accounts Endpoints
async function testSubAccountEndpoints() {
  console.log('\n=== Sub-accounts Endpoints ===');
  
  try {
    // Get all sub-accounts
    const subAccounts = await api.get('/issuing/sub-accounts');
    console.log('All Sub-accounts:', subAccounts.data);
    
    // Create new sub-account
    const newSubAccount = await api.post('/issuing/sub-accounts', {
      wallet_id: 'wallet_123',
      program_id: 'program_456'
    });
    console.log('Created Sub-account:', newSubAccount.data);
    
    const subAccountId = newSubAccount.data.data?.id || 'ee2244b4-257f-4df1-a2e6-ec73ef1f7926';
    
    // Get sub-account by ID
    const subAccount = await api.get(`/issuing/sub-accounts/${subAccountId}`);
    console.log('Sub-account by ID:', subAccount.data);
    
    // Get sub-account transactions
    const transactions = await api.get(`/issuing/sub-accounts/${subAccountId}/transactions`, {
      params: { limit: 10, offset: 0 }
    });
    console.log('Sub-account Transactions:', transactions.data);
    
    // Deposit to sub-account
    const deposit = await api.post(`/issuing/sub-accounts/${subAccountId}/deposit`, {
      amount: 500.00,
      currency: 'USD'
    });
    console.log('Deposit to Sub-account:', deposit.data);
    
    // Withdraw from sub-account
    const withdraw = await api.post(`/issuing/sub-accounts/${subAccountId}/withdraw`, {
      amount: 100.50,
      currency: 'USD'
    });
    console.log('Withdraw from Sub-account:', withdraw.data);
    
  } catch (error) {
    handleError(error);
  }
}

// 3. Cards Endpoints
async function testCardEndpoints() {
  console.log('\n=== Cards Endpoints ===');
  
  try {
    // Get all cards
    const cards = await api.get('/issuing/cards', {
      params: { limit: 10, offset: 0 }
    });
    console.log('All Cards:', cards.data);
    
    // Create new card
    const newCard = await api.post('/issuing/cards', {
      sub_account_id: 'ee2244b4-257f-4df1-a2e6-ec73ef1f7926'
    });
    console.log('Created Card:', newCard.data);
    
    const cardId = newCard.data.data?.id || 'card_123';
    
    // Get card by ID
    const card = await api.get(`/issuing/cards/${cardId}`);
    console.log('Card by ID:', card.data);
    
    // Update card
    const updatedCard = await api.patch(`/issuing/cards/${cardId}`, {
      name: 'Updated Card Name',
      description: 'Updated description'
    });
    console.log('Updated Card:', updatedCard.data);
    
    // Get card sensitive data
    const sensitiveData = await api.get(`/issuing/cards/${cardId}/sensitive`);
    console.log('Card Sensitive Data:', sensitiveData.data);
    
    // Freeze card
    const freezeResult = await api.put(`/issuing/cards/${cardId}/freeze`);
    console.log('Freeze Card:', freezeResult.data);
    
    // Unfreeze card
    const unfreezeResult = await api.put(`/issuing/cards/${cardId}/unfreeze`);
    console.log('Unfreeze Card:', unfreezeResult.data);
    
    // Get card transactions
    const cardTransactions = await api.get(`/issuing/cards/${cardId}/transactions`, {
      params: { 
        limit: 10, 
        offset: 0,
        start_date: '2024-01-01',
        end_date: '2024-12-31'
      }
    });
    console.log('Card Transactions:', cardTransactions.data);
    
    // Update spending limits
    const limits = await api.put(`/issuing/cards/${cardId}/limits`, {
      daily: 1000,
      monthly: 10000,
      yearly: 100000
    });
    console.log('Updated Spending Limits:', limits.data);
    
    // Deposit to card
    const cardDeposit = await api.post(`/issuing/cards/${cardId}/deposit`, {
      amount: 250.75,
      currency: 'USD'
    });
    console.log('Deposit to Card:', cardDeposit.data);
    
    // Withdraw from card
    const cardWithdraw = await api.post(`/issuing/cards/${cardId}/withdraw`, {
      amount: 50.00,
      currency: 'USD'
    });
    console.log('Withdraw from Card:', cardWithdraw.data);
    
    // Create balance card
    const balanceCard = await api.post('/issuing/cards/balance', {
      sub_account_id: 'ee2244b4-257f-4df1-a2e6-ec73ef1f7926'
    });
    console.log('Created Balance Card:', balanceCard.data);
    
    // Create prepaid card
    const prepaidCard = await api.post('/issuing/cards/prepaid', {
      sub_account_id: 'ee2244b4-257f-4df1-a2e6-ec73ef1f7926'
    });
    console.log('Created Prepaid Card:', prepaidCard.data);
    
  } catch (error) {
    handleError(error);
  }
}

// 4. Advanced Examples
async function advancedExamples() {
  console.log('\n=== Advanced Examples ===');
  
  try {
    // Получить карты с фильтрацией
    const filteredCards = await api.get('/issuing/cards', {
      params: {
        limit: 20,
        offset: 0,
        status: 'active',
        sub_account_id: 'ee2244b4-257f-4df1-a2e6-ec73ef1f7926'
      }
    });
    console.log('Filtered Cards:', filteredCards.data);
    
    // Получить транзакции за период
    const periodTransactions = await api.get('/issuing/cards/card_123/transactions', {
      params: {
        start_date: '2024-01-01T00:00:00Z',
        end_date: '2024-01-31T23:59:59Z',
        limit: 50,
        type: 'purchase'
      }
    });
    console.log('Period Transactions:', periodTransactions.data);
    
    // Batch operations
    const batchOperations = [
      api.get('/issuing/sub-accounts'),
      api.get('/issuing/cards'),
      api.get('/issuing/programs')
    ];
    
    const batchResults = await Promise.all(batchOperations);
    console.log('Batch Results:', {
      subAccounts: batchResults[0].data,
      cards: batchResults[1].data,
      programs: batchResults[2].data
    });
    
  } catch (error) {
    handleError(error);
  }
}

// 5. Error Handling Examples
async function errorHandlingExamples() {
  console.log('\n=== Error Handling Examples ===');
  
  try {
    // Попытка получить несуществующую карту
    await api.get('/issuing/cards/non_existent_card');
  } catch (error) {
    console.log('Expected Error (404):', error.response?.data);
  }
  
  try {
    // Попытка создать sub-account без обязательных полей
    await api.post('/issuing/sub-accounts', {
      // wallet_id и program_id отсутствуют
    });
  } catch (error) {
    console.log('Expected Validation Error (400):', error.response?.data);
  }
}

// Главная функция для запуска всех примеров
async function runAllExamples() {
  console.log('🚀 Запуск примеров NoName Cards API...');
  console.log(`Base URL: ${BASE_URL}`);
  console.log(`API Key: ${API_KEY.substring(0, 10)}...`);
  
  await testHealthEndpoints();
  await testSubAccountEndpoints();
  await testCardEndpoints();
  await advancedExamples();
  await errorHandlingExamples();
  
  console.log('\n✅ Все примеры выполнены!');
}

// Запуск примеров
if (require.main === module) {
  runAllExamples().catch(console.error);
}

module.exports = {
  api,
  testHealthEndpoints,
  testSubAccountEndpoints,
  testCardEndpoints,
  advancedExamples,
  errorHandlingExamples
};
