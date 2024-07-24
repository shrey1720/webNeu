const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const DeletedUser = require("../models/deletedUser.js");

router.get("/getUserCount", async (req, res) => {
  try {
    res.json({
      userCount: await User.countDocuments({}),
      deletedUserCount: await DeletedUser.countDocuments({}),
    });
  } catch (error) {
    res.status(500).send("Error reading user count");
  }
});

module.exports = router;
