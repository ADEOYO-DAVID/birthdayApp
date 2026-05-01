const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendBirthdayEmail = async (username, email) => {
  const mailOptions = {
    from: `"Birthday App 🎂" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `Happy Birthday, ${username}! 🎉`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 30px; border-radius: 10px; background: linear-gradient(135deg, #f9f9f9, #fff3f3); border: 1px solid #f0c0c0;">
        <h1 style="color: #e05c5c; text-align: center;">🎂 Happy Birthday, ${username}! 🎂</h1>
        <p style="font-size: 16px; color: #555; text-align: center;">
          Wishing you a day filled with joy, laughter, and all the things that make you smile.
        </p>
        <p style="font-size: 16px; color: #555; text-align: center;">
          May this new year of your life bring you endless happiness and success! 🎊🥳
        </p>
        <div style="text-align: center; margin-top: 30px;">
          <span style="font-size: 50px;">🎁🎈🎉</span>
        </div>
        <p style="font-size: 12px; color: #aaa; text-align: center; margin-top: 30px;">
          With love, from the Birthday App Team ❤️
        </p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
  console.log(`Birthday email sent to ${email}`);
};

module.exports = sendBirthdayEmail;