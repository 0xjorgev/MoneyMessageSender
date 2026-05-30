const express = require('express');
const sgMail = require('@sendgrid/mail');
const { requireApiKey } = require('../middleware/auth');
const { buildSaleEmailHtml, buildSaleEmailSubject } = require('../templates/saleEmail');

const router = express.Router();

const RECIPIENTS = ['jorge@dynamiteapps.io', 'jorgevmendoza@me.com'];
const SENDER = 'info@dynamiteapps.io';

const VALID_PERIODICITIES = ['daily', 'weekly', 'monthly', 'yearly', 'one-time'];

router.post('/', requireApiKey, async (req, res) => {
  const { appId, date, amount, periodicity } = req.body;

  if (!appId || typeof appId !== 'string') {
    return res.status(400).json({ error: '`appId` is required and must be a string.' });
  }
  if (!date || isNaN(Date.parse(date))) {
    return res.status(400).json({ error: '`date` is required and must be a valid ISO date string.' });
  }
  if (amount == null || typeof amount !== 'number' || amount <= 0) {
    return res.status(400).json({ error: '`amount` is required and must be a positive number.' });
  }
  if (!periodicity || !VALID_PERIODICITIES.includes(periodicity.toLowerCase())) {
    return res.status(400).json({
      error: `\`periodicity\` is required. Valid values: ${VALID_PERIODICITIES.join(', ')}.`,
    });
  }

  const payload = { appId, date, amount, periodicity };

  const msg = {
    to: RECIPIENTS,
    from: SENDER,
    subject: buildSaleEmailSubject(payload),
    html: buildSaleEmailHtml(payload),
  };

  try {
    await sgMail.send(msg);
    return res.status(200).json({ message: 'Notification sent.' });
  } catch (err) {
    console.error('SendGrid error:', err.response?.body ?? err.message);
    return res.status(502).json({ error: 'Failed to send email notification.' });
  }
});

module.exports = router;
