const mongoose = require('mongoose');

const rateSchema = new mongoose.Schema({
    currency: { type: String, required: true },
    rate: { type: Number, required: true },
});

const Rate = mongoose.model('Rate', rateSchema);
module.exports = Rate;