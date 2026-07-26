const mongoose = require("mongoose");
const fs = require("fs");
const client = require("../config/redis");
const Blog = require("../models/model2");
const cloudinary = require("../config/cloudinary");
const asyncHandler = require("../middleware/asynchandler");
const createblog = asyncHandler(async (req, res) => {
  let public_id;
  try {
    const { title, content } = req.body;
    if (!req.file) {
      return res.status(400).json({
        msg: "Image is required",
      });
    }
    const id = req.user.id;
    const result = await cloudinary.uploader.upload(req.file.path);
    public_id = result.public_id;
    await fs.promises.unlink(req.file.path);
    const blog = await Blog.create({
      title,
      content,
      image: result.secure_url,
      author_Id: id,
    });
    const keys = await client.keys("blogs:*");
    if (keys.length > 0) {
      await client.del(...keys);
    }
    return res.status(201).json({
      msg: "Blog created successfully!",
      blog,
    });
  } catch (err) {
    console.error(err);
    if (public_id) {
      try {
        await cloudinary.uploader.destroy(public_id);
      } catch (cloudinaryError) {
        console.error(cloudinaryError);
      }
    }
    throw err;
  }
});
const readallblogs = asyncHandler(async (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.max(Number(req.query.limit) || 10, 1);
  const skip = (page - 1) * limit;
  const cachekey = `blogs:page:${page}:limit:${limit}`;
  const cacheblogs = await client.get(cachekey);
  if (cacheblogs) {
    console.log("Cache Hit");
    return res.status(200).json(JSON.parse(cacheblogs));
  }
  const blogs = await Blog.find().skip(skip).limit(limit);
  if (blogs.length === 0) {
    return res.status(200).json({
      msg: "No Blog Found",
      blogs: [],
    });
  }
  const totalblogs = await Blog.countDocuments();
  const totalpages = Math.ceil(totalblogs / limit);
  const response = {
    page,
    limit,
    blogs,
    totalpages,
    totalblogs,
  };
  await client.setEx(cachekey, 60, JSON.stringify(response));
  return res.status(200).json(response);
});
const readblogbyid = asyncHandler(async (req, res) => {
  const id = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      msg: "Invalid blog ID",
    });
  }
  const blog = await Blog.findById(id);
  if (!blog) {
    return res.status(404).json({
      msg: "no blog exist with this id",
    });
  }
  return res.status(200).json(blog);
});
const updatebyid = asyncHandler(async (req, res) => {
  const blog_id = req.params.blog_id;
  const blog = await Blog.findById(blog_id);
  if (!blog) {
    return res.status(404).json({
      msg: "No Blog found",
    });
  }
  if (blog.author_Id.toString() !== req.user.id) {
    return res.status(403).json({
      msg: "Not authorized",
    });
  }
  blog.title = req.body.title;
  blog.content = req.body.content;
  await blog.save();
  const keys = await client.keys("blogs:*");
  if (keys.length > 0) {
    await client.del(...keys);
  }
  return res.status(200).json({
    msg: " Blog update successfully",
  });
});
const deletebyid = asyncHandler(async (req, res) => {
  const blog_id = req.params.blog_id;
  const blog = await Blog.findById(blog_id);
  if (!blog) {
    return res.status(404).json({
      msg: "No Blog found",
    });
  }
  if (blog.author_Id.toString() !== req.user.id) {
    return res.status(403).json({
      msg: "Not authorized",
    });
  }
  await blog.deleteOne();
  const keys = await client.keys("blogs:*");
  if (keys.length > 0) {
    await client.del(...keys);
  }
  return res.status(200).json({
    msg: " Blog Delete successfully",
  });
});
module.exports = {
  createblog,
  readallblogs,
  readblogbyid,
  updatebyid,
  deletebyid,
};
