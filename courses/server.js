const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());

 const uri = "mongodb://localhost:27017/";
const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log("DB connected");
  } catch (error) {
    console.log(error);
  }
};
databaseConnect();

 
const courses = require("./models/Courses");

 
app.listen(3000, () => {
  console.log("hamada bel eshta");
});

 

 
app.post('/courses', async (req, res) => {
  try {
   const newCourse = await courses.create({
  title: req.body.title,
  description: req.body.description,
  instructor: req.body.instructor,
  price: req.body.price,
  category: req.body.category,
  enrolled: req.body.enrolled
});

    res.status(201).json(newCourse);
  } catch (err) {
    res.status(500).json(err);
  }
});

 
app.get('/courses', async (req, res) => {
  const allcourses = await courses.find();
  res.send(allcourses);
});

 
app.patch('/updateone/:category', async (req, res) => {
  const filterCategory = req.params.category;
  const updateData = req.body;

  const result = await courses.updateOne(
    { category: filterCategory },
    { $set: updateData }
  );

  if (result.matchedCount === 0) {
    return res.status(404).json({ message: 'Course not found' });
  }

  res.json({ message: "Course updated" });
});

app.delete('/deleteOne/:category', async (req, res) => {
  const filterCategory = req.params.category;  // FIXED

  const result = await courses.deleteOne({ category: filterCategory });

  if (result.deletedCount === 0) {
    return res.status(404).json({ message: 'Course not found' });
  }

  res.json({ message: "Course deleted" });
});


 