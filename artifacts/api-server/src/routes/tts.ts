import { Router } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

router.post("/tts", async (req, res) => {
  const { text, voice = "nova" } = req.body as { text: string; voice?: string };

  if (!text) {
    res.status(400).json({ error: "text is required" });
    return;
  }

  const mp3 = await openai.audio.speech.create({
    model: "tts-1",
    voice: voice as "nova" | "alloy" | "echo" | "fable" | "onyx" | "shimmer",
    input: text,
  });

  const buffer = Buffer.from(await mp3.arrayBuffer());

  res.setHeader("Content-Type", "audio/mpeg");
  res.setHeader("Content-Length", buffer.length);
  res.end(buffer);
});

export default router;
