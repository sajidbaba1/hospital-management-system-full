const mongoose = require('mongoose');

const departmentSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a department name'],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    head: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
    },
    location: {
      type: String,
      required: [true, 'Please add department location'],
    },
    contactNumber: {
      type: String,
      required: [true, 'Please add contact number'],
    },
    status: {
      type: String,
      enum: ['Active', 'Inactive'],
      default: 'Active',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Department', departmentSchema);