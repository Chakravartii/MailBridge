const Joi = require("joi");
const s = Joi.object({
  to: Joi.string().email().required(),
  subject: Joi.string().required(),
  text: Joi.string().allow(""),
  html: Joi.string().allow(""),
});
module.exports.validateSendMail = (req, res, n) => {
  const { error } = s.validate(req.body);
  if (error) return res.status(400).json({ error: error.details });
  n();
};
