import axios from "axios";
import fs from "fs";
import path from "path";
import { Request, Response } from "express";

const WEBHOOK_VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN as string;
const GRAPH_API_URL = "https://graph.facebook.com/v21.0";

/**
 * Vérifie le webhook lors de l’installation sur Meta Developer.
 */
export const verifyWebhook = (req: Request, res: Response) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode && token === WEBHOOK_VERIFY_TOKEN) {
    console.log("✅ WEBHOOK VERIFIED !");
    return res.status(200).send(challenge);
  }

  console.log("❌ Token invalide :", token);
  res.sendStatus(403);
};

/**
 * Reçoit et traite les événements WhatsApp (messages / statuts)
 */
export const handleWebhook = async (req: Request, res: Response) => {
  try {
    const { entry } = req.body;
    if (!entry?.length) return res.sendStatus(400);

    const change = entry[0].changes?.[0];
    const value = change?.value;
    const message = value?.messages?.[0];
    const status = value?.statuses?.[0];

    // ✅ 1. Gérer les statuts de messages (envoyé, lu, livré, etc.)
    if (status) {
      console.log(
        `📩 Status update: ID=${status.id} STATUS=${status.status} TIMESTAMP=${status.timestamp}`
      );
    }

    // ✅ 2. Gérer les messages entrants
    if (message) {
      console.log("📨 Nouveau message reçu:", message);

      switch (message.type) {
        case "text":
          console.log("💬 Message texte:", message.text.body);
          break;

        case "audio":
          console.log("🎤 Message audio reçu, ID:", message.audio.id);
          await downloadMedia(message.audio.id, "audio");
          break;

        case "image":
          console.log("🖼️ Image reçue, ID:", message.image.id);
          await downloadMedia(message.image.id, "images");
          break;

        case "video":
          console.log("🎬 Vidéo reçue, ID:", message.video.id);
          await downloadMedia(message.video.id, "videos");
          break;

        default:
          console.log("❓ Type de message non géré:", message.type);
      }
    }

    res.sendStatus(200);
  } catch (error) {
    console.error("❌ Erreur Webhook:", error);
    res.sendStatus(500);
  }
};

/**
 * Télécharge le média (image, audio, vidéo) depuis WhatsApp Cloud API
 */
async function downloadMedia(mediaId: string, folder: string) {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  if (!token) throw new Error("Access token manquant");

  const mediaDir = path.join(process.cwd(), "uploads", folder);
  if (!fs.existsSync(mediaDir)) fs.mkdirSync(mediaDir, { recursive: true });

  // Étape 1 : Récupérer l’URL du fichier
  const { data } = await axios.get(`${GRAPH_API_URL}/${mediaId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  // Étape 2 : Télécharger le fichier
  const response = await axios.get(data.url, {
    headers: { Authorization: `Bearer ${token}` },
    responseType: "arraybuffer",
  });

  const filePath = path.join(mediaDir, `${mediaId}.bin`);
  fs.writeFileSync(filePath, response.data);

  console.log(`✅ Média téléchargé: ${filePath}`);
}
