const express = require("express");
const app = express();

app.use(express.json());

// roles (simple)
let userRole = "admin"; // viewer nu change pannalaam

// data store
let records = [];

// create record (income / expense)
app.post("/record", (req, res) => {
  if (userRole !== "admin") {
    return res.status(403).json({ message: "Access denied" });
  }

  const { amount, type, category } = req.body;

  if (!amount || !type) {
    return res.status(400).json({ message: "Invalid data" });
  }

  const newRecord = {
    amount,
    type,
    category,
    date: new Date()
  };

  records.push(newRecord);
  res.json(newRecord);
});

// view records
app.get("/records", (req, res) => {
  res.json(records);
});

// dashboard summary
app.get("/dashboard", (req, res) => {
  let income = 0;
  let expense = 0;

  records.forEach((r) => {
    if (r.type === "income") income += r.amount;
    else expense += r.amount;
  });

  res.json({
    totalIncome: income,
    totalExpense: expense,
    netBalance: income - expense
  });
});

// home
app.get("/", (req, res) => {
  res.send("Finance API Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});