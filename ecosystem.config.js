module.exports = {
    apps: [
        {
            name: "telegram-bot",
            script: "./src/bot/bot.js",
            watch: false,
            autorestart: true,
            max_restarts: 10,
            restart_delay: 5000,
            exp_backoff_restart_delay: 100,
            env: {
                NODE_ENV: "production"
            }
        },
        {
            name: "payment-worker",
            script: "./src/workers/payment.worker.js",
            watch: false,
            autorestart: true,
            max_restarts: 999,
            restart_delay: 5000,
            exp_backoff_restart_delay: 200
        }
    ]
};