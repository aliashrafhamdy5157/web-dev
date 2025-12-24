const express = require("express");
const app = express();

// middlewares
app.use(express.json());

// routes
const courseRoutes = require("./routes/courseRoutes");
app.use("/", courseRoutes);

app.listen(3000, () => console.log("Server running on port 3000"));
