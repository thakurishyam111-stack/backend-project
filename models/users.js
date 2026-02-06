const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  userName: { type: String, required: true },
  userEmail: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phoneNumber: String,
  createdAt: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true },
  profile: {
    firstName: String,
    lastName: String,
    avatar: String
  }
});

const User = mongoose.model('User', userSchema);

module.exports = User;