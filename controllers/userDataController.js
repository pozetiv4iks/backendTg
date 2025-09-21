const Joi = require('joi');

// Временная база данных в памяти (в реальном проекте будет подключение к БД)
let userDataStore = [];

// Validation schemas
const createUserDataSchema = Joi.object({
  tgId: Joi.string().required(),
  tgIdCard: Joi.string().required(),
  email: Joi.string().email().allow('').optional()
});

const updateUserDataSchema = Joi.object({
  tgIdCard: Joi.string().optional(),
  email: Joi.string().email().optional()
});

class UserDataController {
  // Get all user data
  async getAllUserData(req, res) {
    try {
      console.log('📋 GET /user-data - Получение всех пользовательских данных');
      console.log(`📊 Найдено ${userDataStore.length} записей`);
      
      res.json({
        success: true,
        data: userDataStore,
        count: userDataStore.length
      });
    } catch (error) {
      console.error('❌ Ошибка при получении пользовательских данных:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Create new user data
  async createUserData(req, res) {
    try {
      const { tgId, tgIdCard, email } = req.body;
      
      console.log('='.repeat(60));
      console.log('📝 POST /user-data - ПОПЫТКА СОЗДАНИЯ НОВОГО ПОЛЬЗОВАТЕЛЯ');
      console.log('📋 Данные:', { tgId, tgIdCard, email });
      console.log('🕐 Время запроса:', new Date().toISOString());
      console.log('📊 Текущее количество пользователей:', userDataStore.length);

      // Validate request body
      const { error, value } = createUserDataSchema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          error: 'Validation error',
          details: error.details.map(detail => detail.message)
        });
      }

      // Check if user with this tgId already exists
      const existingUser = userDataStore.find(user => user.tgId === tgId);
      if (existingUser) {
        console.log('⚠️ Пользователь с таким Telegram ID уже существует:', {
          id: existingUser.id,
          tgId: existingUser.tgId,
          email: existingUser.email,
          created_at: existingUser.created_at
        });
        return res.status(409).json({
          success: false,
          error: 'User with this Telegram ID already exists',
          data: existingUser
        });
      }

      // Check if email is already used
      const existingEmail = userDataStore.find(user => user.email === email);
      if (existingEmail) {
        console.log('⚠️ Email уже используется другим пользователем:', {
          id: existingEmail.id,
          tgId: existingEmail.tgId,
          email: existingEmail.email,
          created_at: existingEmail.created_at
        });
        return res.status(409).json({
          success: false,
          error: 'Email already exists',
          data: existingEmail
        });
      }

      // Create new user data
      const newUserData = {
        id: userDataStore.length + 1,
        tgId: value.tgId,
        tgIdCard: value.tgIdCard,
        email: value.email,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      userDataStore.push(newUserData);

      console.log('🎉 НОВЫЙ ПОЛЬЗОВАТЕЛЬ СОЗДАН!');
      console.log('✅ Пользовательские данные созданы:', {
        id: newUserData.id,
        tgId: newUserData.tgId,
        tgIdCard: newUserData.tgIdCard,
        email: newUserData.email,
        created_at: newUserData.created_at
      });
      console.log('📊 Общее количество пользователей в системе:', userDataStore.length);

      res.status(201).json({
        success: true,
        data: newUserData
      });
      
      console.log('='.repeat(60));
    } catch (error) {
      console.error('❌ Ошибка при создании пользовательских данных:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Get user data by Telegram ID
  async getUserDataByTgId(req, res) {
    try {
      const { tgId } = req.params;
      
      console.log(`🔍 GET /user-data/tg/${tgId} - Поиск пользователя по Telegram ID`);

      if (!tgId) {
        return res.status(400).json({
          success: false,
          error: 'Telegram ID is required'
        });
      }

      const userData = userDataStore.find(user => user.tgId === tgId);
      
      if (!userData) {
        console.log('❌ Пользователь не найден по Telegram ID:', tgId);
        return res.status(404).json({
          success: false,
          error: 'User not found'
        });
      }

      console.log('✅ Пользователь найден:', {
        id: userData.id,
        tgId: userData.tgId,
        tgIdCard: userData.tgIdCard,
        email: userData.email
      });

      res.json({
        success: true,
        data: userData
      });
    } catch (error) {
      console.error('❌ Ошибка при поиске пользователя по Telegram ID:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Update user data by Telegram ID
  async updateUserDataByTgId(req, res) {
    try {
      const { tgId } = req.params;
      const updateData = req.body;
      
      console.log(`📝 PATCH /user-data/tg/${tgId} - Обновление пользователя по Telegram ID`);
      console.log('📋 Данные для обновления:', updateData);

      if (!tgId) {
        return res.status(400).json({
          success: false,
          error: 'Telegram ID is required'
        });
      }

      // Validate request body
      const { error, value } = updateUserDataSchema.validate(req.body);
      if (error) {
        return res.status(400).json({
          success: false,
          error: 'Validation error',
          details: error.details.map(detail => detail.message)
        });
      }

      // Find user by tgId
      const userIndex = userDataStore.findIndex(user => user.tgId === tgId);
      
      if (userIndex === -1) {
        console.log('❌ Пользователь не найден для обновления:', tgId);
        return res.status(404).json({
          success: false,
          error: 'User not found'
        });
      }

      // Check if email is already used by another user
      if (value.email) {
        const existingEmail = userDataStore.find(user => user.email === value.email && user.tgId !== tgId);
        if (existingEmail) {
          return res.status(409).json({
            success: false,
            error: 'Email already exists',
            data: existingEmail
          });
        }
      }

      // Update user data
      const updatedUserData = {
        ...userDataStore[userIndex],
        ...value,
        updated_at: new Date().toISOString()
      };

      userDataStore[userIndex] = updatedUserData;

      console.log('✅ Пользовательские данные обновлены:', {
        id: updatedUserData.id,
        tgId: updatedUserData.tgId,
        tgIdCard: updatedUserData.tgIdCard,
        email: updatedUserData.email
      });

      res.json({
        success: true,
        data: updatedUserData
      });
    } catch (error) {
      console.error('❌ Ошибка при обновлении пользовательских данных:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Delete user data by Telegram ID
  async deleteUserDataByTgId(req, res) {
    try {
      const { tgId } = req.params;
      
      console.log(`🗑️ DELETE /user-data/tg/${tgId} - Удаление пользователя по Telegram ID`);

      if (!tgId) {
        return res.status(400).json({
          success: false,
          error: 'Telegram ID is required'
        });
      }

      const userIndex = userDataStore.findIndex(user => user.tgId === tgId);
      
      if (userIndex === -1) {
        console.log('❌ Пользователь не найден для удаления:', tgId);
        return res.status(404).json({
          success: false,
          error: 'User not found'
        });
      }

      const deletedUser = userDataStore.splice(userIndex, 1)[0];

      console.log('✅ Пользовательские данные удалены:', {
        id: deletedUser.id,
        tgId: deletedUser.tgId,
        tgIdCard: deletedUser.tgIdCard,
        email: deletedUser.email
      });

      res.json({
        success: true,
        data: deletedUser,
        message: 'User data deleted successfully'
      });
    } catch (error) {
      console.error('❌ Ошибка при удалении пользовательских данных:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  // Get user data by ID
  async getUserDataById(req, res) {
    try {
      const { id } = req.params;
      
      console.log(`🔍 GET /user-data/${id} - Поиск пользователя по ID`);

      if (!id) {
        return res.status(400).json({
          success: false,
          error: 'User ID is required'
        });
      }

      const userData = userDataStore.find(user => user.id === parseInt(id));
      
      if (!userData) {
        console.log('❌ Пользователь не найден по ID:', id);
        return res.status(404).json({
          success: false,
          error: 'User not found'
        });
      }

      console.log('✅ Пользователь найден по ID:', {
        id: userData.id,
        tgId: userData.tgId,
        tgIdCard: userData.tgIdCard,
        email: userData.email
      });

      res.json({
        success: true,
        data: userData
      });
    } catch (error) {
      console.error('❌ Ошибка при поиске пользователя по ID:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = new UserDataController();
