const axios = require("axios");

const TRON_API = "https://api.trongrid.io";

async function getTransactions(address) {
    const url = `${TRON_API}/v1/accounts/${address}/transactions/trc20`;

    const res = await axios.get(url, {
        params: { limit: 20 }
    });

    return res.data.data || [];
}

function isValidUSDT(tx, expectedAmount) {
    const USDT_CONTRACT =
        "TXLAQ63Xg1NAzckPwKHvzw7CSEmLMEqcdj";

    return (
        tx.token_info?.address === USDT_CONTRACT &&
        Number(tx.value) / 1e6 === Number(expectedAmount)
    );
}

module.exports = { getTransactions, isValidUSDT };