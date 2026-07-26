function validblog(req, res, next) {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      msg: "please enter title and content",
    });
  }
  if (!(typeof title === "string") || !(typeof content === "string")) {
    return res.status(400).json({
      msg: "title and content must be String type",
    });
  }
  const trimtitle = title.trim();
  const trimcontent = content.trim();
  req.body.title = trimtitle;
  req.body.content = trimcontent;
  if (trimtitle === "" || trimcontent === "") {
    return res.status(400).json({
      msg: " please enter valid tittle and content",
    });
  }
  if (trimtitle.length < 10 || trimcontent.length < 15) {
    return res.status(400).json({
      msg: "Title must be at least 10 characters and content at least 15 characters",
    });
  }
  next();
}
module.exports = {
  validblog,
};
