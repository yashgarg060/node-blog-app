const Blog = require("../models/model2");
const asyncHandler = require("../middleware/asynchandler");
const search = asyncHandler(async (req, res) => {
  const keyword = req.query.keyword;
  if (!keyword) {
    return res.status(400).json({
      msg: "Search keyword is required",
    });
  }
  const blogs = await Blog.find({
    $or: [
      {
        title: {
          $regex: keyword,
          $options: "i",
        },
      },
      {
        content: {
          $regex: keyword,
          $options: "i",
        },
      },
    ],
  });
  if (blogs.length === 0) {
    return res.status(200).json({
      msg: "No result match",
      blogs: [],
    });
  }
  return res.status(200).json(blogs);
});
module.exports = {
  search,
};
