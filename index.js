const express = require('express');
const mongoose = require('mongoose');

const app = express();
const port = 8080;

app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/userSchemaDB')
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.error(err));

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

// List all users
app.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json({ message: 'Users fetched', users });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Update a user by id
app.put('/user/:id', async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid user id' });
  }

  try {
    const updated = await User.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User updated', user: updated });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete a user by id
app.delete('/user/:id', async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid user id' });
  }

  try {
    const deleted = await User.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted', user: deleted });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});