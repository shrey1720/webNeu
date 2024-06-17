const express = require("express");
const app = express();
const mongoose = require("mongoose");
app.use(express.json());

const profile = require("./routes/profiles");

const PORT = process.env.PORT || 3000;

//CONNECTING TO MONGODB
mongoose
  .connect("mongodb://127.0.0.1:27017/UserDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Connected to MongoDB...");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error("Could not connect to MongoDB...", err));

app.use("/users/api/v1", profile);

