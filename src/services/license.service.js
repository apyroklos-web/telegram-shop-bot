const db = require("../db/db");

const [check] = await db.query(
    "SELECT status FROM orders WHERE id=?",
    [order.id]
);

if (check[0].status !== "pending") {
    return; // already processed
}

async function getLicense(productId) {
    const [rows] = await db.query(
        "UPDATE orders SET status='paid', tx_hash=? WHERE id=? AND status='pending'",
        [txHash, order.id]
    );

    return rows[0];
}

module.exports = { getLicense };