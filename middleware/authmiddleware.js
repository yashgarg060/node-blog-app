const { getuser } = require("../services/services1");
function valid(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({
      msg: " please login first",
    });
  }
  const user = getuser(token);
  if (!user) {
    return res.status(401).json({
      msg: "invalid session",
    });
  }
  req.user = user;
  next();
}
module.exports = {
  valid,
};
