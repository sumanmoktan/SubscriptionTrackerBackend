export const generateEmail = ({
  userName,
  subscriptionName,
  renewableDate,
  planName,
  price,
  paymentMethod,
  accountSettingsLink,
  supportLink,
  daysLeft,
}) => {
  return `
  <div style="font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height:1.6; color:#333;">
    <table cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:600px;margin:auto;background:#fff;border-radius:10px;box-shadow:0 2px 6px rgba(0,0,0,0.1);">
      <tr>
        <td style="padding:20px;text-align:center;background-color:#0078D7;color:#fff;border-top-left-radius:10px;border-top-right-radius:10px;">
          <h2>Subscription Reminder</h2>
        </td>
      </tr>
      <tr>
        <td style="padding:20px;">
          <p>Hi ${userName || "User"},</p>
          <p>This is a reminder that your <strong>${subscriptionName}</strong> (${
    planName || "Plan"
  }) subscription will renew in <strong>${daysLeft} days</strong>.</p>
          <ul style="list-style:none;padding:0;">
            <li><strong>Price:</strong> ${price}</li>
            <li><strong>Payment Method:</strong> ${paymentMethod}</li>
            <li><strong>Renewal Date:</strong> ${new Date(
              renewableDate
            ).toDateString()}</li>
          </ul>
          <p>You can manage your subscription from your <a href="${accountSettingsLink}" style="color:#0078D7;text-decoration:none;">account settings</a>.</p>
          <p>If you have any issues, <a href="${supportLink}" style="color:#0078D7;text-decoration:none;">contact support</a>.</p>
          <p>Thank you for choosing us!</p>
        </td>
      </tr>
      <tr>
        <td style="padding:15px;text-align:center;background-color:#f4f4f4;font-size:12px;color:#888;">
          &copy; ${new Date().getFullYear()} Subscription Service. All rights reserved.
        </td>
      </tr>
    </table>
  </div>`;
};

export const emailTemplates = [
  {
    label: "7 days before reminder",
    generateSubject: (data) =>
      `Reminder: Your ${data.subscriptionName} subscription renews in 7 days!`,
    generateBody: (data) => generateEmail(data),
  },
  {
    label: "5 days before reminder",
    generateSubject: (data) =>
      `Reminder: Your ${data.subscriptionName} subscription renews in 5 days!`,
    generateBody: (data) => generateEmail(data),
  },
];
