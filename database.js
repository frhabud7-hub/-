import express from "express";
import multer from "multer";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("file"), (req, res) => {
  res.json({ status: "Database file uploaded", file: req.file.filename });
});

export default router;