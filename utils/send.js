import dayjs from "dayjs";
import { emailTemplates } from "./email.js";
import transporter, { accountEmail } from "../config/nodemailer.js";

export const sendReminderEmail = async ({ to, type, subscription }) => {
  if (!to || !type) throw new Error("Missing require parameters");

  const template = emailTemplates.find((t) => t.label === type);

  if (!template) throw new Error("Invalid email template");

  const mailInfo = {
    userName: subscription.user.name,
    subscriptionName: subscription.name,
    renewableDate: dayjs(subscription.renewableDate).format("MMM D, YYYY"),
    planName: subscription.name,
    price: `${subscription.currency} ${subscription.price}  ${subscription.frequency}`,
    paymentMethod: subscription.paymentMethod,
  };
  const message = template.generateBody(mailInfo);
  const subject = template.generateSubject(mailInfo);

  const mailOptions = {
    from: accountEmail,
    to: to,
    subject: subject,
    html: message,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) return console.log(error, "error sending email");

    console.log("Email sent: " + info.response);
  });
};
