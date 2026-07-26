const mongoose = require("mongoose");
const Comment = require("../models/model3");
const Blog = require("../models/model2");
const asyncHandler = require("../middleware/asynchandler");
const createcomment = asyncHandler(async (req, res) => {
  const { comment } = req.body;
  const blog_id = req.body.blog_id;
  if (!mongoose.Types.ObjectId.isValid(blog_id)) {
    return res.status(400).json({
      msg: "Invalid Blog  ID",
    });
  }
  const blog = await Blog.findById(blog_id);
  if (!blog) {
    return res.status(404).json({
      msg: "No blog found",
    });
  }
  const newcomment = await Comment.create({
    comment,
    blog_id,
    author_id: req.user.id,
  });
  return res.status(200).json({
    msg: "Comment create successfully",
  });
});
const getcommentbyid = asyncHandler(async (req, res) => {
  const blog_id = req.params.blog_id;
  if (!mongoose.Types.ObjectId.isValid(blog_id)) {
    return res.status(400).json({
      msg: "Invalid Blog  ID",
    });
  }
  const blog = await Blog.findById(blog_id);
  if (!blog) {
    return res.status(404).json({
      msg: "Blog not found",
    });
  }
  const comments = await Comment.find({ blog_id });
  if (comments.length === 0) {
    return res.status(404).json({
      msg: "Blog not found",
      comments: [],
    });
  }
  return res.status(200).json(comments);
});
const updatecomment = asyncHandler(async (req, res) => {
  const comment_id = req.params.comment_id;
  if (!mongoose.Types.ObjectId.isValid(comment_id)) {
    return res.status(400).json({
      msg: "Invalid Comment  ID",
    });
  }
  const newcomment = await Comment.findById(comment_id);
  if (!newcomment) {
    return res.status(404).json({
      msg: "Comment not found",
    });
  }
  if (req.user.id !== newcomment.author_id.toString()) {
    return res.status(403).json({
      msg: "Access denied",
    });
  }
  newcomment.comment = req.body.comment;
  await newcomment.save();
  return res.status(200).json(newcomment);
});
const deletecomment = asyncHandler(async (req, res) => {
  const comment_id = req.params.comment_id;
  if (!mongoose.Types.ObjectId.isValid(comment_id)) {
    return res.status(400).json({
      msg: "Invalid Comment  ID",
    });
  }
  const newcomment = await Comment.findById(comment_id);
  if (!newcomment) {
    return res.status(404).json({
      msg: "Comment not found",
    });
  }
  if (req.user.id !== newcomment.author_id.toString()) {
    return res.status(403).json({
      msg: "Access denied",
    });
  }
  await newcomment.deleteOne();
  return res.status(200).json({
    msg: " Comment  Delete successfully",
  });
});
module.exports = {
  createcomment,
  getcommentbyid,
  updatecomment,
  deletecomment,
};
