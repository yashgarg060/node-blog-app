const User = require("../models/model1");
const asyncHandler = require("../middleware/asynchandler");
const bcrypt = require("bcrypt");
const { setuser } = require("../services/services1");
const signup = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const findemail = await User.findOne({
    email: email,
  });
  if (findemail) {
    return res.status(409).json({
      msg: "alredy account",
    });
  }
  const hashpassword = await bcrypt.hash(password, 10);
  await User.create({
    name,
    email,
    password: hashpassword,
  });
  return res.status(201).json({
    msg: "account created",
  });
});
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  // if (!email || !password) {
  //   return res.status(401).json({
  //     msg: "invalid email or password",
  //   });
  // }
  const user = await User.findOne({
    email: email,
  });
  if (!user) {
    return res.status(401).json({
      msg: "first create account!",
    });
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({
      msg: "incorrect password",
    });
  }
  const token = setuser(user);
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "strict",
  });
  return res.status(201).json({
    msg: "login successful",
  });
});
module.exports = {
  signup,
  login,
};
