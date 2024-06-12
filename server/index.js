const mongoose = require("mongoose");
const express = require("express");
const app = express();
const port = 3000 || process.env.PORT;

app.get("/", (req, res) => res.send("Hello World!"));

mongoose
  .connect("mongodb://localhost:27017")
  .then(() => {
    console.log("Database Connected...");
    app.listen(port, () =>
      console.log(`Server listening on port ${port}!`)
    );
  })
  .catch((err) => console.log(err));
