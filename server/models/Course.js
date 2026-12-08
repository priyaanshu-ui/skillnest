const mongoose = require('mongoose');
module.exports = mongoose.model('Course', new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  instructor: String,
  duration: String,
  price: Number,
}));