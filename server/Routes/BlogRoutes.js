const express = require("express");
const router = express.Router();
const blogControllers = require("../Controllers/BlogControllers")

router.route("/addblogs").post(blogControllers.addBlogs);
router.route("/viewblogs").get(blogControllers.viewblogs);
router.route("/viewblogsbyid/:id").get(blogControllers.viewblogsbyid)

module.exports = router;