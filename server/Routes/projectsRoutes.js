const express = require("express");
const router = express.Router();
const projectControllers = require("../Controllers/projectsControllers");

router.route("/addprojects").post(projectControllers.addprojects);
router.route("/viewprojects").get(projectControllers.viewprojects);
router.route("/deleteprojects/:id").delete(projectControllers.deleteprojects);

module.exports = router