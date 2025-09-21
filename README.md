# NoName Cards API Backend

A Node.js backend API for managing NoName Cards issuing sub-accounts and cards.

## Features

- **Sub-account Management**: Create, retrieve, and manage sub-accounts
- **Card Management**: Full CRUD operations for cards (balance, prepaid, credit)
- **Transaction Handling**: View transactions for both sub-accounts and cards
- **Fund Management**: Deposit and withdraw funds from sub-accounts and cards
- **Security**: Rate limiting, CORS, helmet security headers
- **Validation**: Request validation using Joi
- **Error Handling**: Comprehensive error handling and logging

## API Endpoints

### Health & Info
- `GET /api/health` - Check API health status
- `GET /api/info` - Get API information
- `GET /api/issuing/programs` - Get available issuing programs

### Sub-accounts
- `GET /api/issuing/sub-accounts` - Get all sub-accounts
- `POST /api/issuing/sub-accounts` - Create a new sub-account
- `GET /api/issuing/sub-accounts/:id` - Get sub-account by ID
- `GET /api/issuing/sub-accounts/:id/transactions` - Get sub-account transactions
- `POST /api/issuing/sub-accounts/:id/withdraw` - Withdraw funds from sub-account
- `POST /api/issuing/sub-accounts/:id/deposit` - Deposit funds to sub-account

### Cards
- `GET /api/issuing/cards` - Get all cards
- `POST /api/issuing/cards` - Create a new card
- `GET /api/issuing/cards/:id` - Get card by ID
- `PATCH /api/issuing/cards/:id` - Update card details
- `DELETE /api/issuing/cards/:id` - Delete a card
- `GET /api/issuing/cards/:id/sensitive` - Get card sensitive data
- `PUT /api/issuing/cards/:id/freeze` - Freeze a card
- `PUT /api/issuing/cards/:id/unfreeze` - Unfreeze a card
- `GET /api/issuing/cards/:id/transactions` - Get card transactions
- `PUT /api/issuing/cards/:id/limits` - Update card spending limits
- `POST /api/issuing/cards/:id/deposit` - Deposit funds to card
- `POST /api/issuing/cards/:id/withdraw` - Withdraw funds from card
- `POST /api/issuing/cards/balance` - Create a balance card
- `POST /api/issuing/cards/prepaid` - Create a prepaid card

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
# Create .env file with your configuration
NONAME_API_KEY=nnc_0YGtwEeh2oHoLja07rRHNt3NqvmW6jgfg-MliHXY1Q4
NONAME_BASE_URL=https://sandbox.noname.rest
PORT=3001
NODE_ENV=development
```

3. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

3. Test the API:
```bash
curl http://localhost:3001/api/health
```

## Configuration

The API key is configured in `config.js`. Update the `nonameApiKey` variable with your actual NoName Cards API key.

## Example Usage

### Create a Sub-account
```bash
curl -X POST http://localhost:3001/api/issuing/sub-accounts \
  -H "Content-Type: application/json" \
  -d '{
    "wallet_id": "wallet_123",
    "program_id": "program_456"
  }'
```

### Create a Card
```bash
curl -X POST http://localhost:3001/api/issuing/cards \
  -H "Content-Type: application/json" \
  -d '{
    "sub_account_id": "ee2244b4-257f-4df1-a2e6-ec73ef1f7926"
  }'
```

### Deposit Funds
```bash
curl -X POST http://localhost:3001/api/issuing/cards/card_123/deposit \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 500,
    "currency": "USD"
  }'
```

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "error": "Error message",
  "details": ["Additional error details"]
}
```

## Rate Limiting

The API implements rate limiting:
- 100 requests per 15 minutes per IP address
- Returns 429 status code when limit exceeded

## Security Features

- Helmet.js for security headers
- CORS configuration
- Request validation with Joi
- Rate limiting
- Error handling without sensitive data exposure

## Development

The project uses:
- Express.js for the web framework
- Axios for HTTP requests to NoName Cards API
- Joi for request validation
- Morgan for logging
- Nodemon for development

## License

MIT
