const express = require('express');
const mongoose = require('mongoose');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
const cors = require('cors');

const router = require('./route/praouter');

// Middlewares
app.use(cors());
app.use(express.json());

// Environment Variables
const PORT = process.env.PORT || 5000;
const URL = process.env.MONGO_URL;

// MongoDB Connection
mongoose
  .connect(URL)
  .then(() => {
    console.log("Connected to MongoDB Successfully");
  })
  .catch((err) => {
    console.log("Error in DB connection:", err);
  });

// Default Route
app.get('/', (req, res) => {
  res.send("Hospital Appointment API Running...");
});

// Patient Route
app.use('/patient', router);

// Server Start
app.listen(PORT, () => {
  console.log(`Server is running on Port ${PORT}`);
});
