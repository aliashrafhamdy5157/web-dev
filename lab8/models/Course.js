const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/web_lab")
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("Connection failed:", err));

const CourseSchema = new mongoose.Schema({
    title: String,
    description: String,
    instructorName: String,
    price: Number,
    Category: String,
    numberOfStudentsEnrolled: {
        type: Number,
        default: 0
    },
});

module.exports = mongoose.model("Course", CourseSchema);
