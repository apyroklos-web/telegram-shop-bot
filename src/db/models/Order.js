const mongoose = require('../mongo');
const { Schema } = mongoose;

const OrderSchema = new Schema({
    user_id: { type: Number },
    product: { type: Schema.Types.ObjectId, ref: 'Product' },
    wallet: { type: Schema.Types.ObjectId, ref: 'Wallet' },
    amount: { type: Number },
    status: { type: String, enum: ['pending', 'paid', 'expired'], default: 'pending' },
    tx_hash: { type: String },
    created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', OrderSchema);
