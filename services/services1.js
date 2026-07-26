const { name } = require("ejs");
const jwt = require("jsonwebtoken");
const secret = process.env.JWT_SECRET;
function setuser(user) {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    secret,
    {
      expiresIn: "1d",
    },
  );
}
function getuser(token) {
  try {
    return jwt.verify(token, secret);
  } catch (err) {
    return null;
  }
}
module.exports = {
  setuser,
  getuser,
};

