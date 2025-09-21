# NoName Cards API - Быстрый старт

## 🚀 Запуск сервера
```bash
npm install
npm run dev
```

## 🔗 Базовый URL
```
http://localhost:3001/api
```

## 🔑 API Key
```
nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4
```

---

## 📋 Основные команды

### Проверка работы API
```bash
curl http://localhost:3001/api/health
```

### Создать sub-account
```bash
curl -X POST http://localhost:3001/api/issuing/sub-accounts \
  -H "Content-Type: application/json" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4" \
  -d '{"wallet_id": "wallet_123", "program_id": "program_456"}'
```

### Создать карту
```bash
curl -X POST http://localhost:3001/api/issuing/cards \
  -H "Content-Type: application/json" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4" \
  -d '{"sub_account_id": "ee2244b4-257f-4df1-a2e6-ec73ef1f7926"}'
```

### Получить все карты
```bash
curl -X GET http://localhost:3001/api/issuing/cards \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Пополнить карту
```bash
curl -X POST http://localhost:3001/api/issuing/cards/{card_id}/deposit \
  -H "Content-Type: application/json" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4" \
  -d '{"amount": 100, "currency": "USD"}'
```

---

## 📁 Файлы документации

- `API_ENDPOINTS.md` - Полный список всех эндпоинтов
- `Postman_Collection.json` - Коллекция для Postman
- `examples.js` - Примеры на JavaScript
- `README.md` - Подробная документация

---

## 🧪 Тестирование

### Запустить примеры
```bash
node examples.js
```

### Импортировать в Postman
1. Откройте Postman
2. Import → `Postman_Collection.json`
3. Установите переменные:
   - `baseUrl`: `http://localhost:3001/api`
   - `apiKey`: `nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4`

---

## 🔧 Переменные окружения

Создайте файл `.env`:
```env
NONAME_API_KEY=nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4
NONAME_BASE_URL=https://sandbox.noname.rest/api
PORT=3001
NODE_ENV=development
```

---

## 📊 Структура ответов

### Успех
```json
{
  "success": true,
  "data": { ... }
}
```

### Ошибка
```json
{
  "success": false,
  "error": "Error message",
  "details": ["Additional details"]
}
```
