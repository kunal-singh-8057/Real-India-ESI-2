const express = require("express")
const router = express.Router();
const addadmineController = require("../Controllers/AdmineControllers");

router.route("/addadmine").post(addadmineController.addadmine)
router.route("/loginadmine").post(addadmineController.login)

module.exports = router