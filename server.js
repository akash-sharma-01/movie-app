const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();


app.use(cors());
app.use(express.json());
app.use(express.static('public')); 


const movieRoutes = require('./routes/movies');
app.use('/api/movies', movieRoutes);


mongoose.connect('mongodb://localhost:27017/moviedb')
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(3000, () => {
      console.log('Server running on http://localhost:3000');
    });
  })
  .catch(err => console.error('MongoDB connection error:', err));