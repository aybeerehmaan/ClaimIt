const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/withdrawals', require('./routes/withdrawals'));
app.use('/api/user', require('./routes/user'));

app.get('/', (req, res) =>
  res.json({ message: 'ClaimIt API is running', status: 'ok' })
);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n✅  ClaimIt API running on http://0.0.0.0:${PORT}`);
  console.log(`    Local:   http://localhost:${PORT}`);
  console.log(`    Network: http://<YOUR_IP>:${PORT}\n`);
});