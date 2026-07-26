const validator = require("validator");
function validation2(req, res, next) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({
      msg: "email and password required",
    });
  }
  if (!validator.isEmail(email) || password < 6) {
    return res.status(400).json({
      msg: "invalid email or password",
    });
  }
  next();
}
module.exports = {
  validation2,
};
