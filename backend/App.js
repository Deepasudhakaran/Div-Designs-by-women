
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const connectDB = require('./Config/dbConnection');
const UserRouter = require('./Routes/UserRoutes');
const AdminRouter = require('./Routes/AdminRoutes'); // only if exists

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

// Connect to DB
connectDB();

// Routes
app.use('/users', UserRouter);
app.use('/admin', AdminRouter); // comment this if file not ready

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
