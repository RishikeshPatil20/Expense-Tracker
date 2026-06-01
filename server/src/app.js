import express from "express";
import cors from "cors";
import router from "./routes/transaction.routes.js";

const app = express();

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
  res.send("Expense Tracker API Running");
});
app.use("/api/transactions", router);

export default app;