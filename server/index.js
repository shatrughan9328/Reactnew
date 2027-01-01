
const express = require("express");
const mongoDB = require("./config/db.js");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Database connection
mongoDB();

// APIs started
app.use("/api/students", require("./routes/studentRoute.js"));
// APIs end

app.listen(process.env.PORT, () => {
    console.log(`server is running on http://localhost:${process.env.PORT}`);
});
