const router = require("express").Router();
const controller = require("./auth.controller");

router.post("/login", controller.login);
router.post("/refresh", controller.refresh);

module.exports = router;
