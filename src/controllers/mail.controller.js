const { sendMail } = require("../services/mail.service");

const sendMailController = async (req, res, next) => {
  try {
    const { to, subject, text, html } = req.body;

    // console.log("Incoming mail request:");
    // console.log("To:", to);
    // console.log("Subject:", subject);

    const info = await sendMail({ to, subject, text, html });

    // console.log("Mail Sent Successfully!");
    // console.log("Message ID:", info.messageId);

    res.status(200).json({
      success: true,
      message: "Email sent successfully",
      messageId: info.messageId,
    });
  } catch (err) {
    console.error("Mail sending failed:", err.message);
    next(err);
  }
};

module.exports = { sendMailController };
