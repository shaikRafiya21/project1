const express = require("express");
const router = express.Router();

const Expense = require("../models/Expense");

// Add Expense
router.post("/add", async (req, res) => {

    try {

        const expense = new Expense(req.body);

        await expense.save();

        res.json({
            message: "Expense Added"
        });

    } catch (error) {
        res.status(500).json(error);
    }

});

// Get Expenses
router.get("/", async (req, res) => {

    try {

        const expenses = await Expense.find();

        res.json(expenses);

    } catch (error) {
        res.status(500).json(error);
    }

});

// Delete Expense
router.delete("/:id", async (req, res) => {

    try {

        await Expense.findByIdAndDelete(req.params.id);

        res.json({
            message: "Expense Deleted"
        });

    } catch (error) {
        res.status(500).json(error);
    }

});

module.exports = router;