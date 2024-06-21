const mongoose = require("mongoose");
const express = require("express");
const passport = require('./config/passport.js')
const session = require('express-session')
const MongoStore = require('connect-mongo')
const app = express();
const port = 3000 || process.env.PORT;
require('dotenv').config()
const localAuth = require('./routes/localAuth.js');
const googleAuth = require('./routes/googleAuth.js');
const githubAuth = require('./routes/githubAuth.js');
const linkedinAuth = require('./routes/linkedinAuth.js');
const cookieParser = require("cookie-parser");

app.use(express.json());
app.use(cookieParser());

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: 'mongodb://localhost:27017/neuralize' }),
  cookie: { maxAge: 1000 * 60 * 60 * 24 * 7 }, // 1 week 
  rolling: true //redefining cookie age
}))
app.use(passport.initialize());
app.use(passport.session());

app.get("/", (req, res) => res.send("Hello World!"));
app.use("/auth/api/v1/local", localAuth);
app.use("/auth/api/v1/google", googleAuth);
app.use("/auth/api/v1/github", githubAuth);
app.use("/auth/api/v1/linkedin", linkedinAuth);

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
