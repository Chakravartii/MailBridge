const helmet = require("helmet");
const rate = require("express-rate-limit");
module.exports.securityMiddlewares = [
  helmet(),
  rate({ windowMs: 60000, max: 50 }),
];
