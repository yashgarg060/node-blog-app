const mongoose = require("mongoose");
const newComment = new mongoose.Schema(
  {
    comment: {
      type: String,
      required: true,
    },
    blog_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "blog",
      required: true,
    },
    author_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);
const Comment = mongoose.model("Comment", newComment);
module.exports = Comment;
