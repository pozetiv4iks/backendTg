# NoName Cards API - Полный список запросов

## Базовый URL
```
http://localhost:3001/api
```

## Аутентификация
Все запросы используют API ключ в заголовке:
```
x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4
```

---

## 1. Users Endpoints

### Получить всех пользователей
```bash
curl -X GET http://localhost:3001/api/users \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Создать нового пользователя
```bash
curl -X POST http://localhost:3001/api/users \
  -H "Content-Type: application/json" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4" \
  -d '{
    "nick_name": "ivan_petrov",
    "telegram_id": "123456789",
    "first_name": "Иван",
    "last_name": "Петров",
    "username": "ivan_petrov",
    "language_code": "ru",
    "is_bot": false
  }'
```

### Получить пользователя по ID
```bash
curl -X GET http://localhost:3001/api/users/{user_id} \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Обновить пользователя
```bash
curl -X PATCH http://localhost:3001/api/users/{user_id} \
  -H "Content-Type: application/json" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4" \
  -d '{
    "first_name": "Updated Name",
    "last_name": "Updated Last Name",
    "status": "active"
  }'
```

### Удалить пользователя
```bash
curl -X DELETE http://localhost:3001/api/users/{user_id} \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Поиск пользователей
```bash
curl -X GET "http://localhost:3001/api/users/search?nick_name=ivan_petrov" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Поиск по telegram_id
```bash
curl -X GET "http://localhost:3001/api/users/search?telegram_id=123456789" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Поиск по нескольким параметрам
```bash
curl -X GET "http://localhost:3001/api/users/search?nick_name=ivan_petrov&telegram_id=123456789" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

---

## 2. User Data Endpoints (tgId, tgIdCard, email)

### Получить все пользовательские данные
```bash
curl -X GET http://localhost:3001/api/user-data \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Создать новые пользовательские данные
```bash
curl -X POST http://localhost:3001/api/user-data \
  -H "Content-Type: application/json" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4" \
  -d '{
    "tgId": "123456789",
    "tgIdCard": "card_001",
    "email": "user@example.com"
  }'
```

### Получить пользовательские данные по ID
```bash
curl -X GET http://localhost:3001/api/user-data/{id} \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Получить пользовательские данные по Telegram ID
```bash
curl -X GET http://localhost:3001/api/user-data/tg/{tgId} \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Обновить пользовательские данные по Telegram ID
```bash
curl -X PATCH http://localhost:3001/api/user-data/tg/{tgId} \
  -H "Content-Type: application/json" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4" \
  -d '{
    "tgIdCard": "card_002",
    "email": "newemail@example.com"
  }'
```

### Удалить пользовательские данные по Telegram ID
```bash
curl -X DELETE http://localhost:3001/api/user-data/tg/{tgId} \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

---

## 3. Health & Info Endpoints

### Проверка здоровья API
```bash
curl -X GET http://localhost:3001/api/health
```

### Получить информацию об API
```bash
curl -X GET http://localhost:3001/api/info
```

### Получить доступные программы issuing
```bash
curl -X GET http://localhost:3001/api/issuing/programs
```

---

## 3. Sub-accounts Endpoints

### Получить все sub-accounts
```bash
curl -X GET http://localhost:3001/api/issuing/sub-accounts \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Создать новый sub-account
```bash
curl -X POST http://localhost:3001/api/issuing/sub-accounts \
  -H "Content-Type: application/json" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4" \
  -d '{
    "wallet_id": "wallet_123",
    "program_id": "bbcaff9a-dfdc-4274-a8e5-b65733b8a4e7"
  }'
```

### Получить sub-account по ID
```bash
curl -X GET http://localhost:3001/api/issuing/sub-accounts/{sub_account_id} \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Получить транзакции sub-account
```bash
curl -X GET "http://localhost:3001/api/issuing/sub-accounts/{sub_account_id}/transactions?limit=10&offset=0" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Снять средства с sub-account
```bash
curl -X POST http://localhost:3001/api/issuing/sub-accounts/{sub_account_id}/withdraw \
  -H "Content-Type: application/json" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4" \
  -d '{
    "amount": 100.50,
    "currency": "USD"
  }'
```

### Пополнить sub-account
```bash
curl -X POST http://localhost:3001/api/issuing/sub-accounts/{sub_account_id}/deposit \
  -H "Content-Type: application/json" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4" \
  -d '{
    "amount": 500.00,
    "currency": "USD"
  }'
```

---

## 4. Cards Endpoints

### Получить все карты
```bash
curl -X GET "http://localhost:3001/api/issuing/cards?limit=10&offset=0" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Получить карты по program_id
```bash
curl -X GET "http://localhost:3001/api/issuing/cards?program_id=dbb74408-0318-401c-ac5d-72e522fa8aaa" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Создать новую карту
```bash
curl -X POST http://localhost:3001/api/issuing/cards \
  -H "Content-Type: application/json" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4" \
  -d '{
    "program_id": "dbb74408-0318-401c-ac5d-72e522fa8aaa",
    "sub_account_id": "ee2244b4-257f-4df1-a2e6-ec73ef1f7926",
    "card_name": "Test Card",
    "email": "test@example.com"
  }'
```

### Создать карту без email
```bash
curl -X POST http://localhost:3001/api/issuing/cards \
  -H "Content-Type: application/json" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4" \
  -d '{
    "program_id": "dbb74408-0318-401c-ac5d-72e522fa8aaa",
    "sub_account_id": "ee2244b4-257f-4df1-a2e6-ec73ef1f7926",
    "card_name": "Test Card Without Email"
  }'
```

### Получить карту по ID
```bash
curl -X GET http://localhost:3001/api/issuing/cards/{card_id} \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Обновить данные карты
```bash
curl -X PATCH http://localhost:3001/api/issuing/cards/{card_id} \
  -H "Content-Type: application/json" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4" \
  -d '{
    "name": "Updated Card Name",
    "description": "Updated description"
  }'
```

### Удалить карту
```bash
curl -X DELETE http://localhost:3001/api/issuing/cards/{card_id} \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Получить чувствительные данные карты
```bash
curl -X GET http://localhost:3001/api/issuing/cards/{card_id}/sensitive \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Заморозить карту
```bash
curl -X PUT http://localhost:3001/api/issuing/cards/{card_id}/freeze \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Разморозить карту
```bash
curl -X PUT http://localhost:3001/api/issuing/cards/{card_id}/unfreeze \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Получить транзакции карты
```bash
curl -X GET "http://localhost:3001/api/issuing/cards/{card_id}/transactions?limit=10&offset=0&start_date=2024-01-01&end_date=2024-12-31" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

### Обновить лимиты трат карты
```bash
curl -X PUT http://localhost:3001/api/issuing/cards/{card_id}/limits \
  -H "Content-Type: application/json" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4" \
  -d '{
    "daily": 1000,
    "monthly": 10000,
    "yearly": 100000
  }'
```

### Пополнить карту
```bash
curl -X POST http://localhost:3001/api/issuing/cards/{card_id}/deposit \
  -H "Content-Type: application/json" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4" \
  -d '{
    "amount": 250.75,
    "currency": "USD"
  }'
```

### Снять средства с карты
```bash
curl -X POST http://localhost:3001/api/issuing/cards/{card_id}/withdraw \
  -H "Content-Type: application/json" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4" \
  -d '{
    "amount": 50.00,
    "currency": "USD"
  }'
```

### Создать balance карту
```bash
curl -X POST http://localhost:3001/api/issuing/cards/balance \
  -H "Content-Type: application/json" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4" \
  -d '{
    "sub_account_id": "ee2244b4-257f-4df1-a2e6-ec73ef1f7926"
  }'
```

### Создать prepaid карту
```bash
curl -X POST http://localhost:3001/api/issuing/cards/prepaid \
  -H "Content-Type: application/json" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4" \
  -d '{
    "sub_account_id": "ee2244b4-257f-4df1-a2e6-ec73ef1f7926"
  }'
```

---

## 5. Query Parameters

### Для списков (GET запросы):
- `limit` - количество записей (1-100, по умолчанию 10)
- `offset` - смещение для пагинации (по умолчанию 0)
- `start_date` - начальная дата (ISO 8601 формат)
- `end_date` - конечная дата (ISO 8601 формат)
- `type` - тип транзакции
- `status` - статус карты
- `sub_account_id` - фильтр по sub-account

### Примеры с параметрами:
```bash
# Получить карты с пагинацией
curl -X GET "http://localhost:3001/api/issuing/cards?limit=20&offset=0&status=active" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"

# Получить транзакции за период
curl -X GET "http://localhost:3001/api/issuing/cards/{card_id}/transactions?start_date=2024-01-01T00:00:00Z&end_date=2024-01-31T23:59:59Z&limit=50" \
  -H "x-api-key: nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4"
```

---

## 6. Response Format

### Успешный ответ:
```json
{
  "success": true,
  "data": {
    // данные ответа
  }
}
```

### Ошибка:
```json
{
  "success": false,
  "error": "Error message",
  "details": ["Additional error details"]
}
```

---

## 7. Коды ответов

- `200` - Успешно
- `201` - Создано
- `400` - Ошибка валидации
- `401` - Не авторизован
- `404` - Не найдено
- `429` - Превышен лимит запросов
- `500` - Внутренняя ошибка сервера

---

## 8. Тестирование

### Быстрый тест API:
```bash
# Проверить здоровье
curl http://localhost:3001/api/health

# Получить информацию
curl http://localhost:3001/api/info

# Получить программы
curl http://localhost:3001/api/issuing/programs
```

### Запуск сервера:
```bash
npm install
npm run dev
```

Сервер будет доступен на `http://localhost:3001`
