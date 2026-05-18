const express = require("express");
const router = express.Router();
const path = require("path");
const isLoggedIn = require("../middleware/isLoggedIn");
const views = path.join(__dirname, "/../views");

router.get("/", isLoggedIn, (req, res) => {
  res.sendFile(views + "/dashboard.html");
});

router.get("/register", (req, res) => {
  res.sendFile(views + "/register.html");
});

router.post("/register", (req, res) => {
  res.cookie("username", req.body.username);
  res.redirect("/");
});

module.exports = router;