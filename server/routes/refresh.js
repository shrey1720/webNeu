const express = require("express");
const catchAsync = require("../utils/catchAsync.js");
const router = express.Router();

router.get(
  "/refresh",
  catchAsync(async (req, res) => {
    res.json({
        success: true,
        status: 200,
        message: "Refreshed successfully",
        data: null,
      });
  })
);

module.exports = router;
