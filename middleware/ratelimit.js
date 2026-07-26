const rateLimit = require("express-rate-limit");
const loginlimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 5,
  message: {
    msg: "Too many attempts, please try again later.",
  },
});
const apilimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    msg: "Too many requests, please try again later.",
  },
});

module.exports = {
  loginlimiter,
  apilimiter,
};
