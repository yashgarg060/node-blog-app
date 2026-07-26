const mongoose = require("mongoose");
const newlike = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    blog_id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "blog",
    },
  },
  {
    timestamps: true,
  },
);
newlike.index({ user_id: 1, blog_id: 1 }, { unique: true });
const Like = mongoose.model("Like", newlike);
module.exports = Like;
