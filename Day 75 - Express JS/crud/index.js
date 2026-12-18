const express = require("express");
require("dotenv").config();
const catRouter = require("./routes/categoryRoute");
const prodRouter = require("./routes/productRoute");

const app = express();
const port = process.env.PORT || 7000;

app.use(express.json());

app.get("/", (req, res) => res.send("Hello World!"));

app.use("/categories", catRouter);
app.use("/products", prodRouter);

app.listen(port, () => console.log(`Example app listening on port ${port}!`));