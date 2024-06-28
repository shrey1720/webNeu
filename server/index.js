const mongoose = require("mongoose");
const express = require("express");
const app = express();
const port = 3000 || process.env.PORT;
const events = require("./routes/events.js")

app.use(express.json());
app.use(express.urlencoded({ extended: false }))

app.get("/", (req, res) => res.send("Hello World!"));
app.use("/events/api/v1", events);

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

  // Generic error handling
  res.status(500).json({ message: 'Internal server error' });
});

mongoose
  .connect("mongodb://localhost:27017/neuralize")
  .then(() => {
    console.log("Database Connected...");
    app.listen(port, () =>
      console.log(`Server listening on port ${port}!`)
    );
  })
  .catch((err) => console.log(err));