const cron = require("node-cron");
const paymentService = require("../services/payment.service");

// 🔒 LOCK prevents overlapping runs
let isRunning = false;

async function runPaymentCheck() {
    if (isRunning) {
        console.log("⛔ Previous check still running - skipping cycle");
        return;
    }

    isRunning = true;

    try {
        console.log("🔄 Payment check started:", new Date().toISOString());

        await paymentService.verifyPayments();

        console.log("✅ Payment check completed:", new Date().toISOString());
    } catch (err) {
        console.error("❌ Payment worker error:", err.message);
    } finally {
        isRunning = false;
    }
}

// Runs every 30 seconds (safe for TRON API)
cron.schedule("*/30 * * * * *", runPaymentCheck);

// 🔥 Safety: immediate startup check
runPaymentCheck();

console.log("🟢 Payment worker initialized");