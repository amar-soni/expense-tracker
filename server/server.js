const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config({
  path: __dirname + "/.env"
});

const Expense = require("./models/Expense");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

app.get("/expenses", async (req, res) => {
  const expenses = await Expense.find();
  res.json(expenses);
});

app.post("/expenses", async (req, res) => {
  const expense = new Expense(req.body);
  await expense.save();

  res.json({
    message: "Expense Added"
  });
});

app.delete("/expenses/:id", async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);

  res.json({
    message: "Expense Deleted"
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});