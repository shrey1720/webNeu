const mongoose = require("mongoose");
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
const profile = require("./routes/profiles");
const catchAsync = require('./utils/catchAsync');
const bcrypt = require('bcrypt');

app.get("/", (req, res) => res.send("Hello World!"));

app.use("/users/api/v1", profile);
//Error catch configuration
app.all('*',(req,res,next) =>{
  res.status(404).json({success : false,message : 'Resource not found'});
});

app.use(async (err, req, res, next) => {
  console.error(err.stack); // Log the error stack for debugging

  // Handle specific error types
  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({ message: 'Unauthorized' });
  } else if (err.name === 'NotFoundError') {
    return res.status(404).json({ message: 'Resource not found' });
  }

//   // Generic error handling
  res.status(500).json({ message: 'Internal server error' });
});

mongoose
  .connect("mongodb://127.0.0.1:27017/neuralize", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Connected to MongoDB...");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error("Could not connect to MongoDB...", err));


