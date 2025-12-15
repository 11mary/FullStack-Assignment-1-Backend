const express = require("express");
const cors = require("cors");
const app = express();

// FIX CORS COMPLETELY
app.use(cors());
app.use(express.json());

let courses = [
  { id: 1, name: "React Basics", enrolled: false },
  { id: 2, name: "Node.js Intro", enrolled: false },
  { id: 3, name: "Database Fundamentals", enrolled: false },
  { id: 4, name: "Java SpringBoot", enrolled: false }
];

app.get("/courses", (req, res) => {
  res.json(courses);
});

app.post("/courses/:id/enroll", (req, res) => {
  const id = parseInt(req.params.id);
  const course = courses.find(c => c.id === id);

  if (!course) {
    return res.status(404).json({ error: "Course not found" });
  }

  course.enrolled = true;
  res.json(course);
});

app.listen(3001, () => {
  console.log("Backend running on http://localhost:3001");
});
