function buildSaleEmailHtml({ appId, date, amount, periodicity }) {
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);

  const periodicityLabel = periodicity.charAt(0).toUpperCase() + periodicity.slice(1).toLowerCase();

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>New Sale</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f6f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f6f9;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#1a1a2e 0%,#16213e 50%,#0f3460 100%);border-radius:12px 12px 0 0;padding:36px 40px;text-align:center;">
              <p style="margin:0 0 8px 0;font-size:13px;letter-spacing:3px;text-transform:uppercase;color:#e94560;font-weight:600;">Dynamite Apps</p>
              <h1 style="margin:0;font-size:28px;font-weight:700;color:#ffffff;">New Sale Received 🎉</h1>
              <p style="margin:12px 0 0 0;font-size:14px;color:#a0aec0;">${formattedDate}</p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background:#ffffff;padding:40px;">

              <!-- Amount badge -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:32px;">
                <tr>
                  <td align="center">
                    <div style="display:inline-block;background:linear-gradient(135deg,#e94560,#c0392b);border-radius:50px;padding:16px 40px;">
                      <span style="font-size:36px;font-weight:800;color:#ffffff;">${formattedAmount}</span>
                      <span style="font-size:16px;color:rgba(255,255,255,0.8);margin-left:6px;">/ ${periodicityLabel}</span>
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Details table -->
              <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e8edf2;border-radius:8px;overflow:hidden;">
                <tr style="background:#f8fafc;">
                  <td style="padding:14px 20px;font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:#718096;border-bottom:1px solid #e8edf2;">
                    Sale Details
                  </td>
                </tr>

                <tr>
                  <td style="padding:0 20px;">
                    <table width="100%" cellpadding="0" cellspacing="0">

                      <tr style="border-bottom:1px solid #f0f4f8;">
                        <td style="padding:16px 0;font-size:13px;color:#718096;width:40%;">Source App</td>
                        <td style="padding:16px 0;font-size:14px;font-weight:600;color:#1a202c;text-align:right;">${appId}</td>
                      </tr>

                      <tr style="border-bottom:1px solid #f0f4f8;">
                        <td style="padding:16px 0;font-size:13px;color:#718096;">Amount</td>
                        <td style="padding:16px 0;font-size:14px;font-weight:600;color:#1a202c;text-align:right;">${formattedAmount}</td>
                      </tr>

                      <tr style="border-bottom:1px solid #f0f4f8;">
                        <td style="padding:16px 0;font-size:13px;color:#718096;">Billing Period</td>
                        <td style="padding:16px 0;font-size:14px;font-weight:600;color:#1a202c;text-align:right;">${periodicityLabel}</td>
                      </tr>

                      <tr>
                        <td style="padding:16px 0;font-size:13px;color:#718096;">Date</td>
                        <td style="padding:16px 0;font-size:14px;font-weight:600;color:#1a202c;text-align:right;">${formattedDate}</td>
                      </tr>

                    </table>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f8fafc;border-radius:0 0 12px 12px;border-top:1px solid #e8edf2;padding:20px 40px;text-align:center;">
              <p style="margin:0;font-size:12px;color:#a0aec0;">
                This is an automated notification from <strong style="color:#718096;">Dynamite Apps</strong> · Do not reply to this email
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildSaleEmailSubject({ appId, amount, periodicity }) {
  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);

  const periodicityLabel = periodicity.toLowerCase();

  return `[${appId}] New Sale — ${formattedAmount}/${periodicityLabel}`;
}

module.exports = { buildSaleEmailHtml, buildSaleEmailSubject };
