const mongoose = require('mongoose');
const ClassSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: String,
  day: { type: String, enum: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] },
  start: String, // "09:00"
  end: String,   // "10:00"
  location: String,
}, { timestamps: true});
module.exports = mongoose.model('Class', ClassSchema);
