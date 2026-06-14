const mongoose = require('../mongo');
const { Schema } = mongoose;

const LicenseSchema = new Schema({
    product: { type: Schema.Types.ObjectId, ref: 'Product' },
    license_key: { type: String },
    used: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('License', LicenseSchema);
