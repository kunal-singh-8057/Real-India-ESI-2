const express = require("express");
const router = express.Router();
const userControllers = require("../Controllers/userControllers");

router.route("/addusers").post(userControllers.addusers);
router.route("/login").post(userControllers.login);
router.route("/viewusers").get(userControllers.viewusers);

module.exports = router;
