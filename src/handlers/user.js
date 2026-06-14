const db = require("../db/db");
const config = require("../config");

exports.start = (ctx) => {
    ctx.reply("Welcome to Digital Shop Bot!\nUse /products to browse items.");
};

exports.showProducts = (ctx) => {
    db.query("SELECT * FROM products", (err, results) => {
        if (err) return;

        results.forEach(p => {
            ctx.reply(
                `📦 ${p.name}\n💰 $${p.price}\n\n${p.description}`,
                {
                    reply_markup: {
                        inline_keyboard: [
                            [{ text: "Buy", callback_data: `buy_${p.id}` }]
                        ]
                    }
                }
            );
        });
    });
};

exports.callbacks = (ctx) => {
    const data = ctx.callbackQuery.data;

    if (data.startsWith("buy_")) {
        const productId = data.split("_")[1];

        db.query("SELECT * FROM products WHERE id=?", [productId], (err, res) => {
            const product = res[0];

            db.query(
                "INSERT INTO orders (user_id, product_id, amount) VALUES (?, ?, ?)",
                [ctx.from.id, product.id, product.price]
            );

            ctx.reply(
                `💳 Send ${product.price} USDT (TRC20) to:\n\n${config.WALLET}\n\nAfter payment, your license will be delivered automatically.`
            );
        });
    }
};