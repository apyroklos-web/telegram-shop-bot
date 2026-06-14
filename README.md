# Telegram Shop Bot — README

Small Telegram bot + payment worker for automatic delivery after TRON USDT payments.

**Prerequisites**
- Node.js 18+ and npm
- MongoDB (if migrating) or MySQL (legacy)
- Telegram bot token from BotFather

**Environment**
Create a `.env` file in the project root with these keys (replace values):

DB_HOST=127.0.0.1
DB_USER=your_db_user
DB_PASS=your_db_password
DB_NAME=your_db_name
BOT_TOKEN=123456:ABC-DEF...
WALLET=your_tron_wallet_address
MONGODB_URI=mongodb://127.0.0.1:27017/telegram_bot

Note: use `127.0.0.1` rather than `localhost` to avoid IPv6 (::1) connection issues on Windows.

**Install dependencies**
```bash
cd "E:\work\script\telegram bot"
npm install
```

**Run locally (development)**
- Start worker (separate terminal):
```bash
node src/workers/payment.worker.js
```
- Start bot:
```bash
node src/bot/bot.js
```

**Run in production**
Recommended: use `pm2` or a Windows service. Example:
```bash
npm install -g pm2
pm2 start ecosystem.config.js
```

**MongoDB migration (what was added)**
- `mongoose` dependency added
- New Mongo connection: `src/db/mongo.js`
- Mongoose models: `src/db/models/Product.js`, `Wallet.js`, `Order.js`, `License.js`

Planned next steps to complete migration:
1. Add `MONGODB_URI` to `.env`.
2. Replace SQL queries in the bot, handlers and services with Mongoose model calls.
3. Remove `mysql2` once migration is verified.

**Troubleshooting**
- DB connection errors (EACCES/ECONNREFUSED):
	- Ensure DB server is running and listening on the configured host/port.
	- Use `127.0.0.1` to avoid IPv6 binding issues.
	- Check firewall or MySQL service name on Windows.
- Telegram `getMe` 404 or 401: invalid `BOT_TOKEN` — verify token from BotFather and avoid extra quotes/spaces.

**Quick checks**
```powershell
# Windows: check MySQL service and port
Get-Service | Where-Object { $_.Name -like '*mysql*' }
Test-NetConnection -ComputerName 127.0.0.1 -Port 3306

# Validate Telegram token
Invoke-RestMethod -Uri "https://api.telegram.org/bot$env:BOT_TOKEN/getMe"
```

**Contact / Next steps**
- To continue the migration I can convert one file at a time to Mongoose (suggest starting with `src/bot/bot.js` or `src/services/payment.service.js`). Reply which file you'd like migrated first and I'll implement it and test it locally.

---
Keep your `.env` private. Good luck!# Telegram-shop-bot
# telegram-shop-bot
