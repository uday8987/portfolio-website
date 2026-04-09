const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname)); // Serve static files like CSS

// MongoDB Connection (updated syntax)
mongoose.connect("mongodb://127.0.0.1:27017/formDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB Error:", err));

// Schema
const formSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  address: String,
  gender: String,
  date: Date,
  extra: String
});

// Model
const Form = mongoose.model("Form", formSchema);

// Serve HTML form
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "form.html"));
});

// Handle form submission
app.post("/submit", async (req, res) => {
  try {
    const formData = new Form(req.body);
    await formData.save();
    res.send(`
      <div style="text-align:center; padding:50px;">
        <h2 style="color:green;">✅ Form Submitted Successfully!</h2>
        <a href="/" style="text-decoration:none; color:#6a5acd;">Go Back</a>
      </div>
    `);
  } catch (error) {
    res.send("❌ Error saving data: " + error);
  }
});

// Start server
app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});