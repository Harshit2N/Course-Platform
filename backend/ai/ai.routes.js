const express = require("express");
const router = express.Router();
const { askAI } = require("./ai.controller");
const authMiddleware = require("../../middleware/auth.middleware");
const authorizeRole = require("../../middleware/role.middleware");

router.post(
    "/ask",
    authMiddleware,
    authorizeRole(["student"]),
    askAI
);

module.exports = router;
