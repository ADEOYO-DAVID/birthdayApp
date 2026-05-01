const cron = require('node-cron');
const User = require('../models/User');
const sendBirthdayEmail = require('../utils/sendEmail');

const birthdayJob = () => {
  // Runs every day at 7:00 AM
  cron.schedule('0 7 * * *', async () => {
    console.log('Running birthday check...');

    const today = new Date();
    const month = today.getMonth() + 1; // getMonth() is 0-indexed
    const day = today.getDate();

    try {
      // Find all users whose birth month and day match today
      const birthdayUsers = await User.aggregate([
        {
          $match: {
            $expr: {
              $and: [
                { $eq: [{ $month: '$dateOfBirth' }, month] },
                { $eq: [{ $dayOfMonth: '$dateOfBirth' }, day] },
              ],
            },
          },
        },
      ]);

      if (birthdayUsers.length === 0) {
        console.log('No birthdays today.');
        return;
      }

      for (const user of birthdayUsers) {
        await sendBirthdayEmail(user.username, user.email);
      }

      console.log(`Sent emails to ${birthdayUsers.length} celebrant(s).`);
    } catch (error) {
      console.error('Error running birthday job:', error);
    }
  }, {
    timezone: 'Africa/Lagos' // 👈 set to your timezone
  });
};

module.exports = birthdayJob;