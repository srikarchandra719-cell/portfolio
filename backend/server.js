const mongoose = require("mongoose");
const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

// ✅ ADD MONGODB CONNECTION HERE
mongoose.connect("mongodb+srv://srikarchandra719_db_user:EmTV5urxTUBJJyvn@portfolio.bycrr6l.mongodb.net/portfolio")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Contact API
app.post("/contact", (req, res) => {
  console.log("Message:", req.body);
  res.json({ message: "Message received successfully" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});