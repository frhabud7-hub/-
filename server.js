import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import whatsappRoutes from "./routes/whatsapp.js";
import aiRoutes from "./routes/ai.js";
import databaseRoutes from "./routes/database.js";
import settingsRoutes from "./routes/settings.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/whatsapp", whatsappRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/database", databaseRoutes);
app.use("/api/settings", settingsRoutes);

app.get("/", (req, res) => {
  res.json({ status: "Automation Backend Running" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port", PORT));