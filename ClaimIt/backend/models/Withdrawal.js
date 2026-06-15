const mongoose = require('mongoose');

const withdrawalSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    usd: { type: Number, required: true, min: 0.01 },
    pkr: { type: Number, required: true, min: 1 },
    method: {
      type: String,
      required: true,
      enum: [
        'Payoneer', 'Wise', 'Bank Transfer (SWIFT)',
        'Binance P2P', 'JazzCash', 'EasyPaisa', 'Skrill', 'PayPal (via exchanger)',
      ],
    },
    methodId: {
      type: String,
      enum: ['payoneer','wise','bank','binance','jazzcash','easypaisa','skrill','paypal'],
      default: 'bank',
    },
    effectiveRate: { type: Number },
    marketRateAtTime: { type: Number },
    date: { type: Date, required: true, default: Date.now },
    notes: { type: String, maxlength: 500, default: '' },
  },
  { timestamps: true }
);

withdrawalSchema.pre('save', function (next) {
  if (this.usd && this.pkr) this.effectiveRate = this.pkr / this.usd;
  next();
});

withdrawalSchema.index({ user: 1, date: -1 });

module.exports = mongoose.model('Withdrawal', withdrawalSchema);