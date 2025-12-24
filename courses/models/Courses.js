const mongoose=require("mongoose")
const course = new mongoose.Schema({
  title: String,
  description: String,
  instructor: String,
  price: Number,
  category: String,
  enrolled: Number
});

module.exports=mongoose.model("course",course);