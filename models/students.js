import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema(
{
  studentName: {
    type: String,
    required: [true, "Student name is required"],
    trim: true
  },

  id: {
    type: Number,
    required: [true, "Student ID is required"],
    unique: true
  },

  course: {
    type: String,
    required: [true, "Course is required"],
    trim: true
  },

  fees: {
    type: Number,
    required: [true, "Fees are required"]
  },

  contact: {
    type: String,
    required: [true, "Contact is required"]
  }
},
{
 timestamps: true
}
);

export default mongoose.models.Student ||
mongoose.model("Student", StudentSchema);