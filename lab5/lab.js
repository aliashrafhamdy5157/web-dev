const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/webLab")
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("Connection failed:", err));

const CourseSchema = new mongoose.Schema({
    title: String,
    description:String,
    instructiorName: String,
    price:Number,
    Category:String,
    numberOfStudentsEnrolled:Number
});
module.exports = mongoose.model("Course", CourseSchema);