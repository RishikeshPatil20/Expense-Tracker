import { createTransaction,
  getTransactions,
  deleteTransaction,updateTransaction, } from "../controllers/transaction.controller.js";

import express from "express";

const router = express.Router();

router.post("/", createTransaction);

router.get("/", getTransactions);

router.put("/:id", updateTransaction);

router.delete("/:id", deleteTransaction);

export default router;