require('dotenv').config();
const express = require('express');
const sgMail = require('@sendgrid/mail');
const salesRouter = require('./routes/sales');

const app = express();
const PORT = process.env.PORT || 3000;

if (!process.env.SENDGRID_API_KEY) {
  console.error('FATAL: SENDGRID_API_KEY is not set.');
  process.exit(1);
}
if (!process.env.API_KEY) {
  console.error('FATAL: API_KEY is not set.');
  process.exit(1);
}

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.use('/api/sales', salesRouter);

app.listen(PORT, () => {
  console.log(`MoneyMessageSender running on port ${PORT}`);
});
