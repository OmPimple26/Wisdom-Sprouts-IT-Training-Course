// const colors = require('colors')
// require('dotenv').config()

// console.log("Om".blue)
// console.log("Om Pimple".bgMagenta)

// const port = process.env.PORT
// console.log(port.green)


const colors = require('colors')
const express = require('express')
require('dotenv').config()

const app = express();
const port = process.env.PORT

app.get("/", (req, res) => {
  res.status(200).send("My first server is running successfully!");
});

app.get("/about", (req, res) => {
  res.status(200).send("This is About Us page");
});

app.get("/contact", (req, res) => {
  res.status(200).send("This is Contact Us page");
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`.bgWhite.red);
});