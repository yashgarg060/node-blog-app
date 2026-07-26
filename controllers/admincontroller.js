const mongoose = require("mongoose");
const User = require("../models/model1");
const asyncHandler = require("../middleware/asynchandler");
const getallusers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-password");
  if (users.length === 0) {
    return res.status(200).json({
      msg: "No User Found",
      users: [],
    });
  }
  return res.status(200).json(users);
});
const getuserbyid = asyncHandler(async (req, res) => {
  const id = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      msg: "Invalid User ID",
    });
  }
  const user = await User.findById(id).select("-password");
  if (!user) {
    return res.status(404).json({
      msg: "No user found  with this Id",
    });
  }
  return res.status(200).json(user);
});
const deleteUser = asyncHandler(async (req, res) => {
  const id = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      msg: "Invalid User ID",
    });
  }
  const user = await User.findById(id);
  if (!user) {
    return res.status(404).json({
      msg: "No User found  with this Id",
    });
  }
  if (req.user.id === id) {
    return res.status(400).json({
      msg: "Admin not allowed to delete his own  account",
    });
  }
  await user.deleteOne();
  return res.status(200).json({
    msg: " User  Delete successfully",
  });
});
const changerole = asyncHandler(async (req, res) => {
  const id = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      msg: "Invalid User ID",
    });
  }
  const user = await User.findById(id).select("-password");
  if (!user) {
    return res.status(404).json({
      msg: "No User found  with this Id",
    });
  }
  if (req.user.id === id) {
    return res.status(400).json({
      msg: "Admin not allowed to change  his role",
    });
  }
  const role = req.body.role;
  const allowroles = ["user", "admin", "moderator"];
  if (!allowroles.includes(role)) {
    return res.status(403).json({
      msg: "Access  denied",
    });
  }
  user.role = req.body.role;
  await user.save();
  return res.status(200).json({
    msg: "role changed sucessfully",
    user: user,
  });
});
module.exports = {
  getallusers,
  getuserbyid,
  deleteUser,
  changerole,
};
