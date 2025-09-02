const express = require("express");
const contactController = require("../Controllers/ContactControllers")
const router = express.Router();

router.route("/addcontact").post(contactController.addcontact)
module.exports = router