const twilio = require("twilio");

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

const sendOtp = async (phone, otp) => {
  const formattedPhone = phone.startsWith("+") ? phone : `+91${phone}`;
  console.log(`Sending OTP ${otp} to ${formattedPhone}`);

  await client.messages.create({
    body: `Your OTP is ${otp}`,
    from: process.env.TWILIO_PHONE_NUMBER,
    to: formattedPhone
  });
};


module.exports = sendOtp;
