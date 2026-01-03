const express = require("express");
const Contact = require("../models/Contact");
const router = express.Router();

// GET all contacts
router.get("/", async (req, res) => {
  const contacts = await Contact.find();
  res.json(contacts);
});

// ADD contact
router.post("/", async (req, res) => {
  const contact = await Contact.create(req.body);
  res.json(contact);
});

// DELETE contact
router.delete("/:id", async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ message: "Contact deleted" });
});

module.exports = router;
