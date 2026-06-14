const { Telegraf } = require("telegraf");
const db = require("../db/db");

const bot = new Telegraf(process.env.BOT_TOKEN);
require("../utils/logger");

// START
bot.start(async (ctx) => {
    const [products] = await db.query("SELECT * FROM products");

    let msg = "🛍 Available Products:\n\n";

    products.forEach(p => {
        msg += `${p.id}. ${p.name} - $${p.price}\n`;
    });

    ctx.reply(msg + "\nSend product ID to buy.");
});

// BUY FLOW
bot.on("text", async (ctx) => {
    const productId = ctx.message.text;

    const [product] = await db.query(
        "SELECT * FROM products WHERE id=?",
        [productId]
    );

    if (!product[0]) return;

    const [wallet] = await db.query(
        "SELECT * FROM wallets WHERE used=0 LIMIT 1"
    );

    if (!wallet[0]) return ctx.reply("No wallets available");

    await db.query(
        "UPDATE wallets SET used=1 WHERE id=?",
        [wallet[0].id]
    );

    await db.query(
        "INSERT INTO orders (user_id, product_id, wallet_id, amount) VALUES (?, ?, ?, ?)",
        [ctx.from.id, product[0].id, wallet[0].id, product[0].price]
    );

    ctx.reply(
        `💳 Pay ${product[0].price} USDT (TRC20)\n\n` +
        `Wallet:\n${wallet[0].address}\n\n` +
        `After payment, delivery is automatic.`
    );
});

bot.launch();
console.log("Bot running...");