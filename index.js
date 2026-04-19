const express = require('express');
const mongoose = require('mongoose'); 
const { authContollers } = require('./contollers/authContollers');

const app = express();
app.use(express.json());


mongoose.connect('mongodb://localhost:27017/testdb')
  .then(() => console.log('MongoDB connected successfully!'))
  .catch((err) => console.log('Database connection error:', err));

app.post('/registration', authContollers)

app.listen(5000, () => {
  console.log('Server is running on port 5000');
});
