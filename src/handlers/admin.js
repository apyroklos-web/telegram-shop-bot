const db = require("../db/db");

exports.addProduct = (ctx) => {
    const input = ctx.message.text.split(" ").slice(1).join(" ");

    // format: name|price|description
    const [name, price, description] = input.split("|");

    db.query(
        "INSERT INTO products (name, price, description) VALUES (?, ?, ?)",
        [name, price, description],
        () => {
            ctx.reply("✅ Product added successfully");
        }
    );
};