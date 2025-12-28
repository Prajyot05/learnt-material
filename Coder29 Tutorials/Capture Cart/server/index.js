const express = require('express');
const dotenv = require('dotenv');
const {readdirSync} = require('fs')

const authRoute = require("./authRoutes");

dotenv.config();

const app = express();

const port = process.env.PORT || 3000;

app.use("/api", authRoute);

app.get("/", (req, res) => {
    res.send("Server Running...")
})


app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})