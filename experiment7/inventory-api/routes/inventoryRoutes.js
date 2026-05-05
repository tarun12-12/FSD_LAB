const express = require("express");
const router = express.Router();


let inventory = [
    { id: 1, name: "Laptop", quantity: 10 },
    { id: 2, name: "Phone", quantity: 25 }
];


router.get("/", (req, res) => {
    res.json(inventory);
});

router.get("/:id", (req, res) => {
    const item = inventory.find(i => i.id == req.params.id);

    if (!item) {
        return res.status(404).json({ message: "Item not found" });
    }

    res.json(item);
});

// POST add new item
router.post("/", (req, res) => {
    const { name, quantity } = req.body;

    const newItem = {
        id: inventory.length + 1,
        name,
        quantity
    };

    inventory.push(newItem);
    res.status(201).json(newItem);
});

// PUT update item
router.put("/:id", (req, res) => {
    const item = inventory.find(i => i.id == req.params.id);

    if (!item) {
        return res.status(404).json({ message: "Item not found" });
    }

    item.name = req.body.name || item.name;
    item.quantity = req.body.quantity || item.quantity;

    res.json(item);
});

// DELETE item
router.delete("/:id", (req, res) => {
    inventory = inventory.filter(i => i.id != req.params.id);
    res.json({ message: "Item deleted" });
});

module.exports = router;