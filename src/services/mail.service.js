const t = require("../config/mailer");

module.exports.sendMail = ({ to, subject, text, html }) =>
  t.sendMail({ 
    from: process.env.FROM_EMAIL, to, subject, text, html 
});
