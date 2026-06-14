const mongoose = require('../mongo');
const { Schema } = mongoose;

const WalletSchema = new Schema({
    address: { type: String, required: true },
    private_key: { type: String },
    used: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Wallet', WalletSchema);
