const cron = require("node-cron");
const paymentService = require("../services/payment.service");

require("../utils/logger");

setInterval(() => {
    console.log("💓 Worker alive:", new Date().toISOString());
}, 60000);

cron.schedule("*/1 * * * *", async () => {
    console.log("Checking payments...");
    await paymentService.verifyPayments();
});