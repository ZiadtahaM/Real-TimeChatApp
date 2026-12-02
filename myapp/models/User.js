
// models/User.js

// Import mongoose to define the schema and model.
const mongoose = require('mongoose');
// Import bcrypt for password hashing.
const bcrypt = require('bcrypt');

// Define the User Schema.
// A schema maps to a MongoDB collection and defines the shape of the documents within that collection.
const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String },
  date: { type: Date, default: Date.now },
});

// Pre-save hook to hash the password before saving the user to the database.
UserSchema.pre('save', async function (next) {
  // Check if the password field has been modified or if it's a new user.
  if (!this.isModified('password')) {
    return next();
  }
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

// Method to compare the entered password with the hashed password in the database.
UserSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Create and export the User model based on the UserSchema.
module.exports = mongoose.model('User', UserSchema);
