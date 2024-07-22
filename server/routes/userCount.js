const express = require("express");
const router = express.Router();
const { readCounts } = require("../utils/counts.js");

router.get("/getUserCount", async (req, res) => {
  try {
    const count = await readCounts();
    res.json({ count });
  } catch (error) {
    res.status(500).send("Error reading user count");
  }
});

module.exports = router;
