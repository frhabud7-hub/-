import express from "express";

const router = express.Router();

router.post("/save", (req, res) => {
  res.json({ status: "Settings saved successfully" });
});

export default router;