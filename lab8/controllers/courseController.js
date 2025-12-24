const Course = require("../models/Course");

// CREATE
exports.createCourse = async (req, res) => {
  try {
    const course = new Course(req.body);
    await course.save();
    res.status(201).send(course);
  } catch (err) {
    res.status(400).send({ error: err.message });
  }
};

// READ ALL
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.send(courses);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
};

// READ ONE
exports.getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).send({ error: "Course not found" });
    res.send(course);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
};

// UPDATE
exports.updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!course) return res.status(404).send({ error: "Course not found" });
    res.send(course);
  } catch (err) {
    res.status(400).send({ error: err.message });
  }
};

// DELETE
exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).send({ error: "Course not found" });
    res.send({ message: "Course deleted" });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
};
