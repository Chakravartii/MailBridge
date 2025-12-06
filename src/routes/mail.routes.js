const r = require("express").Router();
const { sendMailController } = require("../controllers/mail.controller");
const { validateSendMail } = require("../middlewares/validateRequest");
r.post("/send", validateSendMail, sendMailController);
module.exports = r;
