import express from "express";
import fetch from "node-fetch";

const router = express.Router();

router.post("/webhook", async (req, res) => {
  const message = req.body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.text?.body;
  if (!message) return res.sendStatus(200);

  // Placeholder AI response
  const reply = "Message received successfully";

  await fetch(`https://graph.facebook.com/v17.0/${process.env.PHONE_NUMBER_ID}/messages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: req.body.entry[0].changes[0].value.messages[0].from,
      text: { body: reply }
    })
  });

  res.sendStatus(200);
});

router.get("/verify", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];
  if (mode && token === process.env.VERIFY_TOKEN) return res.status(200).send(challenge);
  return res.sendStatus(403);
});

export default router;