const Withdrawal = require('../models/Withdrawal');

function detectMethodId(method) {
  const m = method.toLowerCase();
  if (m.includes('payoneer')) return 'payoneer';
  if (m.includes('wise'))     return 'wise';
  if (m.includes('binance'))  return 'binance';
  if (m.includes('jazz'))     return 'jazzcash';
  if (m.includes('easy'))     return 'easypaisa';
  if (m.includes('skrill'))   return 'skrill';
  if (m.includes('paypal'))   return 'paypal';
  return 'bank';
}

exports.create = async (req, res) => {
  try {
    const { usd, pkr, method, date, notes, marketRateAtTime } = req.body;
    if (!usd || !pkr || !method || !date)
      return res.status(400).json({ success: false, message: 'USD, PKR, method and date are required.' });
    const w = await Withdrawal.create({
      user: req.user._id,
      usd: parseFloat(usd),
      pkr: parseFloat(pkr),
      method,
      methodId: detectMethodId(method),
      date: new Date(date),
      notes: notes || '',
      marketRateAtTime: marketRateAtTime || null,
    });
    res.status(201).json({ success: true, withdrawal: w });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const { period } = req.query;
    let filter = { user: req.user._id };
    if (period === 'weekly')
      filter.date = { $gte: new Date(Date.now() - 7 * 86400000) };
    else if (period === 'monthly')
      filter.date = { $gte: new Date(Date.now() - 30 * 86400000) };
    const withdrawals = await Withdrawal.find(filter).sort({ date: -1 });
    res.json({ success: true, count: withdrawals.length, withdrawals });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAnalytics = async (req, res) => {
  try {
    const all = await Withdrawal.find({ user: req.user._id }).sort({ date: -1 });
    const now = new Date();
    const weekly  = all.filter(w => w.date >= new Date(now - 7  * 86400000));
    const monthly = all.filter(w => w.date >= new Date(now - 30 * 86400000));

    const methodMap = {};
    all.forEach(w => {
      if (!methodMap[w.method])
        methodMap[w.method] = { usd: 0, pkr: 0, count: 0, methodId: w.methodId };
      methodMap[w.method].usd   += w.usd;
      methodMap[w.method].pkr   += w.pkr;
      methodMap[w.method].count += 1;
    });

    const methodStats = Object.entries(methodMap)
      .map(([name, d]) => ({ name, methodId: d.methodId, totalUsd: d.usd, totalPkr: d.pkr, count: d.count, avgRate: d.pkr / d.usd }))
      .sort((a, b) => b.avgRate - a.avgRate);

    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const d  = new Date(); d.setDate(d.getDate() - i);
      const ds = d.toISOString().split('T')[0];
      const dayData = all.filter(w => w.date.toISOString().split('T')[0] === ds);
      last7Days.push({ date: ds, label: d.toLocaleDateString('en', { weekday: 'short' }), usd: dayData.reduce((a, w) => a + w.usd, 0), count: dayData.length });
    }

    const sum = arr => ({ totalUsd: arr.reduce((a,w)=>a+w.usd,0), totalPkr: arr.reduce((a,w)=>a+w.pkr,0), count: arr.length });

    res.json({
      success: true,
      analytics: {
        all: sum(all), weekly: sum(weekly), monthly: sum(monthly),
        methodStats, last7Days,
        recentWithdrawals: all.slice(0, 20),
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteOne = async (req, res) => {
  try {
    const w = await Withdrawal.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!w) return res.status(404).json({ success: false, message: 'Withdrawal not found.' });
    res.json({ success: true, message: 'Withdrawal deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};