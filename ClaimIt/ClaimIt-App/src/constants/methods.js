export const METHODS = [
  {
    id: 'payoneer', name: 'Payoneer', selectLabel: 'Payoneer',
    type: 'Bank Transfer via Payoneer',
    feePercent: 2.0, fixedFee: 0, spread: 0.5,
    delivery: '1–3 business days', minAmount: 50,
    gradientColors: ['#c2410c', '#ea580c'], brandColor: '#FF4800', advanced: false,
    tagline: 'Most popular for Pakistani freelancers on Upwork, Fiverr & Freelancer.com',
    steps: [
      { title: 'Receive payment to Payoneer', desc: 'Your client pays into your Payoneer USD balance. Ensure your account is verified with CNIC.', tip: null },
      { title: 'Request local bank transfer', desc: 'Go to Payoneer → Withdraw → To Local Bank Account. Enter your Pakistani bank IBAN.', tip: 'MCB, HBL, UBL and Meezan Bank work best.' },
      { title: 'Payoneer deducts 2% fee', desc: 'Payoneer charges 2% of the withdrawal. No fixed fee, but rate is slightly below market.', tip: null },
      { title: 'Funds arrive in PKR', desc: 'Bank receives PKR at Payoneer rate (₨0.50–1.00 below market). Takes 1–3 business days.', tip: 'Check your bank incoming transfer fee — some charge PKR 500–1500 extra.' },
      { title: 'Log it in ClaimIt', desc: 'Record the USD sent and PKR received to track your effective rate over time.', tip: null },
    ],
    pros: ['Accepted on all major freelance platforms', 'Simple — no crypto needed', 'Regulated and safe', 'Great for beginners'],
    cons: ['2% fee reduces earnings', 'Rate slightly below market', 'Up to 3 days to receive', 'Minimum $50 withdrawal'],
  },
  {
    id: 'wise', name: 'Wise', selectLabel: 'Wise',
    type: 'Multi-currency Smart Transfer',
    feePercent: 0.5, fixedFee: 1.5, spread: 1.0,
    delivery: '1–2 business days', minAmount: 1,
    gradientColors: ['#0369a1', '#0ea5e9'], brandColor: '#00B9FF', advanced: false,
    tagline: 'Lowest overall fees with near-mid-market rates — best for frequent smaller withdrawals',
    steps: [
      { title: 'Set up your Wise account', desc: 'Create a Wise account and verify with CNIC or passport. Add your Pakistani bank under Recipients.', tip: 'Use the exact same name as your bank account to avoid rejections.' },
      { title: 'Receive USD to Wise balance', desc: 'Some platforms support direct Wise transfers. Share your Wise USD account details with clients.', tip: null },
      { title: 'Initiate USD → PKR transfer', desc: 'Send Money → USD to PKR → enter your bank. Wise shows exact fee and rate upfront.', tip: 'Wise uses mid-market rate — much better than traditional banks.' },
      { title: 'Wise deducts fees', desc: 'Fee: 0.5% + $1.50 fixed. Exchange rate is near mid-market with ~1% spread.', tip: null },
      { title: 'PKR credited to bank', desc: 'Transfer arrives in 1–2 business days. You get email confirmation with exact amounts.', tip: null },
      { title: 'Log it in ClaimIt', desc: 'Record the USD and exact PKR received for accurate rate tracking.', tip: null },
    ],
    pros: ['Lowest overall fees', 'Transparent real exchange rate', 'No hidden charges', 'Works from $1'],
    cons: ['Not usable on all platforms', 'Complex initial setup', '~1% conversion spread', 'Not available for all clients'],
  },
  {
    id: 'bank', name: 'Bank Transfer', selectLabel: 'Bank Transfer (SWIFT)',
    type: 'SWIFT / Wire Transfer',
    feePercent: 0, fixedFee: 25, spread: 3.0,
    delivery: '3–7 business days', minAmount: 200,
    gradientColors: ['#1e3a8a', '#1d4ed8'], brandColor: '#1d4ed8', advanced: false,
    tagline: 'Best for large amounts ($500+) — fixed $25 fee becomes negligible at high volumes',
    steps: [
      { title: 'Get your bank SWIFT details', desc: 'Visit your bank (MCB, HBL, UBL) and get international wire receiving details: SWIFT code, IBAN, branch address.', tip: 'Keep a PDF of your bank wire instructions to share with every client.' },
      { title: 'Share wire details with client', desc: 'Provide full IBAN, SWIFT/BIC code, bank name, branch address and your full legal name as per CNIC.', tip: 'Name must match exactly — even a middle name difference causes rejection.' },
      { title: 'Client sends the wire', desc: 'Client sends USD via SWIFT. They may pay $20–50 on their end as sender fees.', tip: null },
      { title: 'Correspondent banks process', desc: 'Wires pass through 1–3 correspondent banks, each may deduct $10–25.', tip: 'Ask your bank about "OUR" vs "SHA" fee options.' },
      { title: 'Bank converts to PKR', desc: 'Your bank applies their rate (₨3–5 below market) plus PKR 500–2000 remittance fee.', tip: 'Best for $500+ where fixed $25 becomes proportionally small.' },
      { title: 'Log it in ClaimIt', desc: 'Record exact USD and PKR to track your bank\'s effective rate.', tip: null },
    ],
    pros: ['No percentage fee — only flat $25', 'Ideal for $500+ withdrawals', 'Completely regulated and safe', 'Works with any client worldwide'],
    cons: ['Slow: 3–7 business days', '$25 flat fee hurts small amounts', 'Bank rate 3–5% below market', 'Correspondent banks deduct extra'],
  },
  {
    id: 'binance', name: 'Binance P2P', selectLabel: 'Binance P2P',
    type: 'USDT Crypto Wallet / P2P',
    feePercent: 0, fixedFee: 0, spread: 0,
    delivery: 'Same day (1–4 hours)', minAmount: 10,
    gradientColors: ['#78350f', '#d97706'], brandColor: '#F0B90B', advanced: true,
    tagline: 'Highest PKR rates — zero fees, but requires crypto trading experience',
    steps: [
      { title: 'Receive payment as USDT', desc: 'Ask client to pay in USDT (TRC-20 or BEP-20) to your Binance wallet address.', tip: 'Always double-check the network. Wrong network = permanent loss of funds.' },
      { title: 'Wait for USDT confirmation', desc: 'TRC-20 confirms in minutes, BEP-20 in seconds. USDT appears in your Binance Spot wallet.', tip: null },
      { title: 'Find a P2P buyer', desc: 'Binance → P2P → Sell USDT. Filter by payment method. Pick buyers with 98%+ completion rate and 500+ trades.', tip: 'Never trade with accounts under 50 trades. Always read reviews.' },
      { title: 'Initiate the trade', desc: 'Enter USDT amount. Buyer\'s PKR gets locked in escrow. Wait for them to send PKR.', tip: null },
      { title: 'Receive PKR then release USDT', desc: 'Once PKR arrives, confirm receipt and release USDT from escrow.', tip: '⚠️ CRITICAL: Never release USDT before receiving PKR. Cannot be reversed.' },
      { title: 'Log it in ClaimIt', desc: 'Record the USD equivalent and PKR to compare P2P rate in Analytics.', tip: null },
    ],
    pros: ['Zero fees — highest PKR rate', 'Same-day settlement', 'Rate often ₨5–15 above market', 'Flexible from $10'],
    cons: ['High fraud risk for beginners', 'Requires crypto knowledge', 'USDT can fluctuate', 'Binance can freeze accounts'],
  },
  {
    id: 'jazzcash', name: 'JazzCash', selectLabel: 'JazzCash',
    type: 'Mobile Wallet Transfer',
    feePercent: 1.5, fixedFee: 0, spread: 1.5,
    delivery: 'Same day', minAmount: 1,
    gradientColors: ['#991b1b', '#dc2626'], brandColor: '#E31E24', advanced: false,
    tagline: 'Instant PKR delivery to your JazzCash wallet — ideal for small quick withdrawals',
    steps: [
      { title: 'Enable JazzCash for international', desc: 'Ensure your JazzCash is fully verified (Level 3 KYC with CNIC). Visit a Jazz franchise or use the app.', tip: null },
      { title: 'Use a supported remittance service', desc: 'JazzCash works with WorldRemit, Remitly, and Ria. Most freelance platforms don\'t directly support JazzCash.', tip: 'WorldRemit → JazzCash is the smoothest combination.' },
      { title: 'Sender initiates transfer', desc: 'Client sends USD via the remittance platform to your CNIC-linked JazzCash number.', tip: null },
      { title: 'Conversion and fees applied', desc: 'JazzCash charges 1.5% on incoming transfers. Rate set by the remittance partner.', tip: null },
      { title: 'Receive PKR in wallet', desc: 'Funds appear in your JazzCash wallet within minutes.', tip: null },
      { title: 'Log it in ClaimIt', desc: 'Record the transaction to compare rates in Analytics.', tip: null },
    ],
    pros: ['Instant delivery', 'Available without a bank account', 'Widespread agent network', 'Easy mobile access'],
    cons: ['Not on major freelance platforms', '1.5% fee plus spread', 'Daily/monthly limits apply', 'Less competitive for large amounts'],
  },
  {
    id: 'easypaisa', name: 'EasyPaisa', selectLabel: 'EasyPaisa',
    type: 'Telenor Mobile Wallet',
    feePercent: 1.5, fixedFee: 0, spread: 1.5,
    delivery: 'Same day', minAmount: 1,
    gradientColors: ['#166534', '#15803d'], brandColor: '#00A651', advanced: false,
    tagline: 'Telenor-powered wallet with broad Pakistan coverage and instant PKR delivery',
    steps: [
      { title: 'Verify your EasyPaisa account', desc: 'Complete full KYC with Telenor SIM and CNIC at an EasyPaisa shop or via the app. Level 2+ required.', tip: null },
      { title: 'Use a partner remittance service', desc: 'EasyPaisa receives via WorldRemit, Ria, Western Union, or Remitly.', tip: 'WorldRemit → EasyPaisa is the most reliable option.' },
      { title: 'Client sends USD', desc: 'Client sends to your EasyPaisa-linked mobile number via the remittance app.', tip: null },
      { title: 'Conversion and fees applied', desc: 'EasyPaisa charges 1.5% on incoming transfers. Rate set by the remittance partner.', tip: null },
      { title: 'PKR arrives instantly', desc: 'Funds appear in your EasyPaisa wallet in minutes.', tip: null },
      { title: 'Log it in ClaimIt', desc: 'Record the withdrawal for accurate earnings tracking.', tip: null },
    ],
    pros: ['Instant settlement', 'Works without a bank account', 'Widespread agent network', 'Good for small amounts'],
    cons: ['1.5% incoming fee', 'Not on major freelance platforms', 'Daily/monthly limits apply', 'Rate not competitive for large amounts'],
  },
  {
    id: 'skrill', name: 'Skrill', selectLabel: 'Skrill',
    type: 'Digital Wallet',
    feePercent: 1.9, fixedFee: 0, spread: 1.2,
    delivery: '1–2 business days', minAmount: 10,
    gradientColors: ['#4c1d95', '#7c3aed'], brandColor: '#862165', advanced: false,
    tagline: 'Popular with Upwork users — decent rates for mid-range amounts',
    steps: [
      { title: 'Create and verify Skrill account', desc: 'Sign up at Skrill.com, complete identity verification with CNIC and proof of address. Link your Pakistani bank.', tip: null },
      { title: 'Receive to Skrill USD balance', desc: 'Enable Skrill as payment method on Upwork or other supported platforms.', tip: null },
      { title: 'Withdraw to bank account', desc: 'Skrill → Withdraw → Bank Account. Skrill converts USD to PKR and wires to your account.', tip: 'Check Skrill\'s live conversion rate before withdrawing.' },
      { title: 'Fees deducted', desc: 'Skrill charges 1.9% on withdrawal. Conversion spread is ~1.2% below mid-market.', tip: null },
      { title: 'PKR arrives in bank', desc: 'Transfer completes in 1–2 business days.', tip: null },
      { title: 'Log it in ClaimIt', desc: 'Record the USD and PKR to track Skrill\'s effective rate.', tip: null },
    ],
    pros: ['Direct Upwork integration', 'Low minimum from $10', 'Reasonably fast', 'Decent for mid-range amounts'],
    cons: ['1.9% fee is high', 'Hidden conversion spread', 'Occasional account freezes', 'Not as supported as Payoneer'],
  },
  {
    id: 'paypal', name: 'PayPal', selectLabel: 'PayPal (via exchanger)',
    type: 'Via Third-Party Exchanger',
    feePercent: 0, fixedFee: 5, spread: 4.0,
    delivery: 'Same day', minAmount: 20,
    gradientColors: ['#1e3a8a', '#0369a1'], brandColor: '#003087', advanced: false,
    tagline: 'PayPal is restricted in Pakistan — use only via verified third-party exchangers',
    steps: [
      { title: 'Important: PayPal restricted in Pakistan', desc: 'Pakistani residents cannot directly receive PayPal. Third-party exchangers convert your balance to PKR.', tip: '⚠️ This method carries significant risk. Only use well-reviewed, established exchangers.' },
      { title: 'Find a trusted exchanger', desc: 'Search Pakistani freelancer Facebook groups or Mustakbil forums for reputable exchangers.', tip: 'Ask for at least 3 references. 2+ years of history preferred.' },
      { title: 'Negotiate the rate', desc: 'Exchangers offer 3–5% below market. Compare multiple before deciding.', tip: 'Larger amounts give you better negotiating power.' },
      { title: 'Send PayPal to exchanger', desc: 'Send to their verified PayPal email. Verify identity thoroughly first.', tip: '⚠️ Highest-risk step. Never send to unverified accounts.' },
      { title: 'Receive PKR to bank or wallet', desc: 'Legitimate exchangers send PKR within hours. Always get a receipt first.', tip: null },
      { title: 'Log it in ClaimIt', desc: 'Record the transaction. PayPal typically yields the worst effective rate.', tip: null },
    ],
    pros: ['Works when clients only have PayPal', 'Many clients prefer PayPal', 'Widely used globally', 'Instant once exchanger sends'],
    cons: ['PayPal banned in Pakistan', 'Real fraud risk with exchangers', 'Worst exchange rate', 'No buyer protection'],
  },
];

export function calculateMethod(method, usdAmount, marketRate) {
  const fee         = (usdAmount * method.feePercent) / 100 + method.fixedFee;
  const netUsd      = usdAmount - fee;
  const effectiveRate = marketRate - method.spread;
  const pkrReceived   = netUsd * effectiveRate;
  return { ...method, fee, netUsd, effectiveRate, pkrReceived };
}

export function rankMethods(usdAmount, marketRate) {
  return METHODS
    .map(m => calculateMethod(m, usdAmount, marketRate))
    .sort((a, b) => b.pkrReceived - a.pkrReceived);
}

export function getMethodById(id) {
  return METHODS.find(m => m.id === id) || null;
}