// seed.js
const mongoose = require("mongoose");

const Student = require("./models/Student.js");
const Faculty = require("./models/Faculty.js");
const Course = require("./models/Course.js");
const initialData = require("./initialData.cjs");
 // Create a separate file to hold full data

mongoose.connect("mongodb://localhost:27017/campus", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(async () => {
  console.log("Connected to MongoDB. Seeding data...");

  // Clear previous data
  await Student.deleteMany({});
  await Faculty.deleteMany({});
  await Course.deleteMany({});

  for (const [dept, deptData] of Object.entries(initialData)) {
    // Seed students
    for (const year of ["1st", "2nd", "3rd", "4th"]) {
      const students = deptData[year];
      for (const student of students) {
        await Student.create({ ...student, department: dept, year });
      }
    }

    // Seed faculty
    for (const fac of deptData.faculty) {
      await Faculty.create({ ...fac, department: dept });
    }

    // Seed courses
    for (const year of ["1st", "2nd", "3rd", "4th"]) {
      const courses = deptData.Courses[year];
      for (const course of courses) {
        await Course.create({ ...course, department: dept, year });
      }
    }
  }

  console.log("Seeding completed.");
  process.exit(0);
})
.catch((err) => {
  console.error("Error seeding data:", err);
  process.exit(1);
});
