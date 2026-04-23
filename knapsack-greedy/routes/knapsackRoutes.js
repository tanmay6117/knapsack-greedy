const express = require("express");
const router = express.Router();

const fractionalKnapsack = require("../algorithms/fractionalKnapsack");

router.post("/knapsack", (req, res) => {
    const { capacity, items } = req.body;

    const result = fractionalKnapsack(capacity, items);

    res.json(result);
});

module.exports = router;