const mongoose = require("mongoose");
const Blog = require("../models/model2");
const Like = require("../models/model4");
const asyncHandler = require("../middleware/asynchandler");
const likeblog = asyncHandler(async (req, res) => {
  const blog_id = req.params.blog_id;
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
  const like = await Like.findOne({
    user_id: req.user.id,
    blog_id: blog_id,
  });
  if (like) {
    return res.status(400).json({
      msg: "you alredy liked the blog",
    });
  }
  const newlike = await Like.create({
    user_id: req.user.id,
    blog_id: blog_id,
  });
  return res.status(201).json({
    msg: "Blog liked sucessfully",
    like: newlike,
  });
});
const unlikeblog = asyncHandler(async (req, res) => {
  const blog_id = req.params.blog_id;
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
  const like = await Like.findOne({
    user_id: req.user.id,
    blog_id: blog_id,
  });
  if (!like) {
    return res.status(400).json({
      msg: "you have not liked the blog yet",
    });
  }
  await like.deleteOne();
  return res.status(200).json({
    msg: " Blog unlike  successfully",
  });
});
const totallike = asyncHandler(async (req, res) => {
  const blog_id = req.params.blog_id;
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
  const totalLikes = await Like.countDocuments({ blog_id });
  return res.status(200).json({
    msg: `This blog has ${totalLikes} likes.`,
    totalLikes: totalLikes,
  });
});
const knowlike = asyncHandler(async (req, res) => {
  const blog_id = req.params.blog_id;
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
  const like = await Like.findOne({
    user_id: req.user.id,
    blog_id: blog_id,
  });
  if (!like) {
    return res.status(200).json({
      msg: "Not like yet",
      like: false,
    });
  }
  return res.status(200).json({
    msg: "User liked this blog",
    like: true,
  });
});
module.exports = {
  likeblog,
  unlikeblog,
  totallike,
  knowlike,
};
