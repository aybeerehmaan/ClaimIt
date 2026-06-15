export function formatCurrency(amount, currency = 'PKR') {
  if (amount === null || amount === undefined) return '—';
  const num = parseFloat(amount);
  if (isNaN(num)) return '—';
  if (currency === 'PKR') return '₨' + Math.round(num).toLocaleString();
  if (currency === 'USD') return '$' + num.toLocaleString();
  return num.toFixed(2);
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatDateInput(date) {
  const d   = date instanceof Date ? date : new Date(date);
  const y   = d.getFullYear();
  const m   = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning ☀️';
  if (h < 17) return 'Good afternoon 🌤️';
  return 'Good evening 🌙';
}

export function getInitials(name = '') {
  return name.split(' ').filter(Boolean).map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

export function methodNameToId(methodName) {
  const n = (methodName || '').toLowerCase();
  if (n.includes('payoneer')) return 'payoneer';
  if (n.includes('wise'))     return 'wise';
  if (n.includes('binance'))  return 'binance';
  if (n.includes('jazz'))     return 'jazzcash';
  if (n.includes('easy'))     return 'easypaisa';
  if (n.includes('skrill'))   return 'skrill';
  if (n.includes('paypal'))   return 'paypal';
  return 'bank';
}