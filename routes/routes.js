const express = require("express");
const uploads = require("../middleware/uploads");
const router = express.Router();
const { validation } = require("../middleware/middleware");
const { valid } = require("../middleware/authmiddleware");
const { validblog } = require("../middleware/blogmiddleware");
const { validation2 } = require("../middleware/loginmiddleware");
const { signup, login } = require("../controllers/authcontroller");
const { loginlimiter } = require("../middleware/ratelimit");
const {
  createblog,
  readallblogs,
  readblogbyid,
  updatebyid,
  deletebyid,
} = require("../controllers/blogcontroller");
const { authorize } = require("../middleware/adminmiddleware");
const {
  getallusers,
  getuserbyid,
  deleteUser,
  changerole,
} = require("../controllers/admincontroller");
const { search } = require("../controllers/searchcontroller");
const {
  createcomment,
  getcommentbyid,
  updatecomment,
  deletecomment,
} = require("../controllers/commentcontroller");
const {
  likeblog,
  totallike,
  unlikeblog,
  knowlike,
} = require("../controllers/likecontroller");
// const { uploader } = require("../config/cloudinary");
// authentication
router.post("/valid", validation, (req, res) => {
  res.json({
    msg: "validation pass",
  });
});
router.post("/sign", signup);
router.post("/login", validation2, loginlimiter, login);
// admin control
router.get("/users", valid, authorize("admin"), getallusers);
router.get("/userbyid/:id", valid, authorize("admin"), getuserbyid);
router.delete("/userdelete/:id", valid, authorize("admin"), deleteUser);
router.patch("/changerole/:id", valid, authorize("admin"), changerole);
// blog CRUD
router.post("/blog", valid, uploads.single("image"), validblog, createblog);
router.get("/readblog", valid, readallblogs);
router.get("/readblogbyid/:id", valid, readblogbyid);
router.put("/updatebyid/:blog_id", valid, validblog, updatebyid);
router.delete("/deletebyid/:blog_id", valid, deletebyid);
// comment CRUD
router.post("/comment", valid, createcomment);
router.get("/comment/:blog_id", valid, getcommentbyid);
router.put("/updatecomment/:comment_id", valid, updatecomment);
router.delete("/deletecomment/:comment_id", valid, deletecomment);
// like operations
router.post("/likeblog/:blog_id", valid, likeblog);
router.get("/totallikes/:blog_id", valid, totallike);
router.delete("/unlike/:blog_id", valid, unlikeblog);
router.get("/knowlike/:blog_id", valid, knowlike);
// search
router.get("/search", valid, search);
module.exports = router;
