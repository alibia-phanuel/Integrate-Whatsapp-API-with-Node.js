import axios from "axios";
import FormData from "form-data";
import fs from "fs";
import path from "path";
import { Request, Response } from "express";
import multer, { FileFilterCallback } from "multer";
const API_URL = `https://graph.facebook.com/v22.0/${process.env.WHATSAPP_ID}`;
// ✅ Config multer (stockage temporaire du fichier uploadé)
const upload = multer({
  dest: "uploads/",
  fileFilter: (
    req: Request,
    file: Express.Multer.File,
    cb: FileFilterCallback
  ) => {
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (allowed.includes(file.mimetype)) {
      cb(null, true); // tout va bien
    } else {
      // TypeScript accepte maintenant l'erreur
      const error = new Error("Type de fichier non supporté");
      cb(error);
    }
  },
});

export const uploadMiddleware = upload.single("file");

export async function sendTemplateMessage(req: Request, res: Response) {
  try {
    const response = await axios.post(
      `${API_URL}/messages`,
      {
        messaging_product: "whatsapp",
        to: process.env.WHATSAPP_NUMBER,
        type: "template",
        template: {
          name: "hello_world",
          language: { code: "en_US" },
        },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json(response.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function sendTextMessage(req: Request, res: Response) {
  try {
    const { message } = req.body;

    const response = await axios.post(
      `${API_URL}/messages`,
      {
        messaging_product: "whatsapp",
        to: process.env.WHATSAPP_NUMBER,
        type: "text",
        text: { body: message || "This is a text message" },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json(response.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function sendMediaMessage(req: Request, res: Response) {
  try {
    const { mediaId, caption } = req.body;

    const response = await axios.post(
      `${API_URL}/messages`,
      {
        messaging_product: "whatsapp",
        to: process.env.WHATSAPP_NUMBER,
        type: "image",
        image: {
          id: mediaId || "4276490246007574",
          caption: caption || "This is a media message",
        },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json(response.data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

// 🔥 Endpoint unique : upload + envoi WhatsApp
export async function uploadAndSend(req: Request, res: Response) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Aucun fichier envoyé." });
    }

    const filePath = path.resolve(req.file.path);
    const originalName = req.file.originalname;
    const ext = path.extname(originalName).toLowerCase();

    // Forcer le type MIME correct
    let mimeType = "image/png";
    if (ext === ".jpg" || ext === ".jpeg") mimeType = "image/jpeg";
    else if (ext === ".webp") mimeType = "image/webp";

    // ✅ 1. Upload image sur WhatsApp Cloud API
    const data = new FormData();
    data.append("messaging_product", "whatsapp");
    data.append("file", fs.createReadStream(filePath), {
      filename: originalName,
      contentType: mimeType,
    });
    data.append("type", mimeType);

    const uploadResponse = await axios.post(`${API_URL}/media`, data, {
      headers: {
        Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
        ...data.getHeaders(),
      },
    });

    const mediaId = uploadResponse.data.id;

    // ✅ 2. Envoi du message WhatsApp avec la media_id
    const messageResponse = await axios.post(
      `${API_URL}/messages`,
      {
        messaging_product: "whatsapp",
        to: process.env.WHATSAPP_NUMBER,
        type: "image",
        image: {
          id: mediaId,
          caption: req.body.caption || "Voici votre image",
        },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    // Supprimer le fichier temporaire
    fs.unlinkSync(filePath);

    res.json({
      success: true,
      media_id: mediaId,
      message_id: messageResponse.data.messages?.[0]?.id || null,
      message: "Image uploadée et message envoyé avec succès ✅",
    });
  } catch (error: any) {
    console.error(
      "🔥 Erreur uploadAndSend:",
      error.response?.data || error.message
    );
    res.status(500).json({
      error: error.response?.data || error.message,
    });
  }
}
