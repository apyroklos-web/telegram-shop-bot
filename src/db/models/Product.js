const mongoose = require('../mongo');
const { Schema } = mongoose;

const ProductSchema = new Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
