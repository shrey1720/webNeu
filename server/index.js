require("dotenv").config();

const mongoose = require("mongoose");
const express = require("express");
const passport = require("./config/passport.js");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const cookieParser = require("cookie-parser");
const newsLetter = require("./utils/newsLetter");
const cors = require("cors")
const {
  localAuth,
  googleAuth,
  githubAuth,
  linkedInAuth,
  profile,
  events,
  resources,
  feedback,
  contact,
  teams,
  userCount,
  refresh
} = require("./routes/index.js");
const app = express();
app.set("trust proxy", 1);

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin:["https://neuralize.in","https://www.neuralize.in","https://neuralize.onrender.com"],
  methods:"GET,POST,PUT,DELETE",
  credentials:true
}))
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
    cookie: { secure: process.env.NODE_ENV !== "development",
      sameSite: process.env.NODE_ENV === "development" ? "lax" : "none",maxAge: 1000 * 60 * 60 * 24 * 7 }, // 1 week
  })
);
app.use(passport.initialize());
app.use(passport.session());

app.get("/", (req, res) => res.send("Hello World!"));

app.use("/auth/api/v1/local", localAuth);
app.use("/auth/api/v1/google", googleAuth);
app.use("/auth/api/v1/github", githubAuth);
app.use("/auth/api/v1/linkedin", linkedInAuth);
app.use("/users/api/v1", profile);
app.use("/events/api/v1", events);
app.use("/resources/api/v1", resources);
app.use("/feedback/api/v1", feedback);
app.use("/contact/api/v1",contact);
app.use("/teams/api/v1",teams);
app.use("/api/v1",userCount);
app.use("/newsLetter/api/v1", newsLetter);  
app.use("/ref/api/v1", refresh);  

const catchAsync = require("./utils/catchAsync");

app.get("/", (req, res) => res.send("Hello World!"));

//Error catch configuration
app.all("*", (req, res, next) => {
  res.status(404).json({ success: false, message: "Resource not found" });
});

app.use(async (err, req, res, next) => {
  console.error(err.stack); // Log the error stack for debugging

  // Handle specific error types
  if (err.name === "UnauthorizedError") {
    return res.status(401).json({ message: "Unauthorized" });
  } else if (err.name === "NotFoundError") {
    return res.status(404).json({ message: "Resource not found" });
  }

  // Generic error handling
 return res.status(500).json({ message: "Internal server error" });
});


const port = 3000 || process.env.PORT;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Database Connected...");
    app.listen(port, () => console.log(`Server listening on port ${port}!`));
  })
  .catch((err) => console.log(err));
