const express = require('express');
const router = express.Router();

// Моковые данные пользователей для демонстрации
let users = [
  {
    id: '1',
    nick_name: 'test_user',
    telegram_id: '123456789',
    first_name: 'Test',
    last_name: 'User',
    username: 'testuser',
    language_code: 'ru',
    is_bot: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    status: 'active',
    metadata: {
      wallet_id: 'wallet_123456789',
      last_activity: new Date().toISOString()
    }
  },
  {
    id: '2',
    nick_name: 'ivan_petrov',
    telegram_id: '987654321',
    first_name: 'Иван',
    last_name: 'Петров',
    username: 'ivan_petrov',
    language_code: 'ru',
    is_bot: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    status: 'active',
    metadata: {
      wallet_id: 'wallet_987654321',
      last_activity: new Date().toISOString()
    }
  }
];

// GET /users - Получить всех пользователей
router.get('/', (req, res) => {
  try {
    console.log('📋 GET /users - Получение всех пользователей');
    console.log(`📊 Найдено ${users.length} пользователей`);
    
    res.json({
      success: true,
      data: users,
      count: users.length
    });
  } catch (error) {
    console.error('❌ Ошибка при получении пользователей:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// POST /users - Создать нового пользователя
router.post('/', (req, res) => {
  try {
    const { nick_name, telegram_id, first_name, last_name, username, language_code, is_bot, metadata } = req.body;
    
    console.log('📝 POST /users - Создание нового пользователя');
    console.log('📋 Данные пользователя:', { nick_name, telegram_id, first_name, last_name, username });

    // Проверяем, не существует ли уже пользователь с таким nick_name
    const existingUser = users.find(user => user.nick_name === nick_name);
    if (existingUser) {
      console.log('⚠️ Пользователь с таким nick_name уже существует');
      return res.status(400).json({
        success: false,
        error: 'Пользователь с таким nick_name уже существует'
      });
    }

    // Создаем нового пользователя
    const newUser = {
      id: (users.length + 1).toString(),
      nick_name,
      telegram_id,
      first_name: first_name || nick_name,
      last_name: last_name || '',
      username: username || '',
      language_code: language_code || 'ru',
      is_bot: is_bot || false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      status: 'active',
      metadata: {
        wallet_id: `wallet_${telegram_id}`,
        last_activity: new Date().toISOString(),
        ...metadata
      }
    };

    users.push(newUser);
    
    console.log('✅ Новый пользователь создан:', {
      id: newUser.id,
      nick_name: newUser.nick_name,
      telegram_id: newUser.telegram_id
    });

    res.status(201).json({
      success: true,
      data: newUser
    });
  } catch (error) {
    console.error('❌ Ошибка при создании пользователя:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// GET /users/:id - Получить пользователя по ID
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    console.log(`🔍 GET /users/${id} - Поиск пользователя по ID`);
    
    const user = users.find(u => u.id === id);
    
    if (!user) {
      console.log('❌ Пользователь не найден');
      return res.status(404).json({
        success: false,
        error: 'Пользователь не найден'
      });
    }

    console.log('✅ Пользователь найден:', user.nick_name);
    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('❌ Ошибка при поиске пользователя:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// PATCH /users/:id - Обновить пользователя
router.patch('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    console.log(`📝 PATCH /users/${id} - Обновление пользователя`);
    console.log('📋 Данные для обновления:', updateData);
    
    const userIndex = users.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
      console.log('❌ Пользователь не найден');
      return res.status(404).json({
        success: false,
        error: 'Пользователь не найден'
      });
    }

    // Обновляем пользователя
    users[userIndex] = {
      ...users[userIndex],
      ...updateData,
      updated_at: new Date().toISOString()
    };

    console.log('✅ Пользователь обновлен:', users[userIndex].nick_name);
    res.json({
      success: true,
      data: users[userIndex]
    });
  } catch (error) {
    console.error('❌ Ошибка при обновлении пользователя:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// DELETE /users/:id - Удалить пользователя
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    console.log(`🗑️ DELETE /users/${id} - Удаление пользователя`);
    
    const userIndex = users.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
      console.log('❌ Пользователь не найден');
      return res.status(404).json({
        success: false,
        error: 'Пользователь не найден'
      });
    }

    const deletedUser = users.splice(userIndex, 1)[0];
    console.log('✅ Пользователь удален:', deletedUser.nick_name);
    
    res.json({
      success: true,
      message: 'Пользователь успешно удален',
      data: deletedUser
    });
  } catch (error) {
    console.error('❌ Ошибка при удалении пользователя:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// GET /users/search - Поиск пользователей
router.get('/search', (req, res) => {
  try {
    const { nick_name, telegram_id, username, status } = req.query;
    
    console.log('🔍 GET /users/search - Поиск пользователей');
    console.log('📋 Параметры поиска:', { nick_name, telegram_id, username, status });
    
    let filteredUsers = [...users];
    
    // Фильтрация по параметрам
    if (nick_name) {
      filteredUsers = filteredUsers.filter(user => 
        user.nick_name.toLowerCase().includes(nick_name.toLowerCase())
      );
    }
    
    if (telegram_id) {
      filteredUsers = filteredUsers.filter(user => 
        user.telegram_id === telegram_id
      );
    }
    
    if (username) {
      filteredUsers = filteredUsers.filter(user => 
        user.username && user.username.toLowerCase().includes(username.toLowerCase())
      );
    }
    
    if (status) {
      filteredUsers = filteredUsers.filter(user => 
        user.status === status
      );
    }
    
    console.log(`📊 Найдено ${filteredUsers.length} пользователей`);
    
    res.json({
      success: true,
      data: filteredUsers,
      count: filteredUsers.length
    });
  } catch (error) {
    console.error('❌ Ошибка при поиске пользователей:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
