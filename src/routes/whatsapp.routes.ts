import { Router } from "express";
import {
  sendTemplateMessage,
  sendTextMessage,
  sendMediaMessage,
  uploadMiddleware,
  uploadAndSend,
} from "../controllers/whatsapp.controller";

const router = Router();

/**
 * @swagger
 * /whatsapp/template:
 *   post:
 *     summary: Envoie un message template WhatsApp
 *     responses:
 *       200:
 *         description: Template envoyé
 */
router.post("/template", sendTemplateMessage);

/**
 * @swagger
 * /whatsapp/text:
 *   post:
 *     summary: Envoie un message texte WhatsApp
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *                 example: "Bonjour"
 *     responses:
 *       200:
 *         description: Message envoyé
 */
router.post("/text", sendTextMessage);

/**
 * @swagger
 * /whatsapp/media:
 *   post:
 *     summary: Envoie un message média WhatsApp avec mediaId
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               mediaId:
 *                 type: string
 *                 example: "780851568286097"
 *               caption:
 *                 type: string
 *                 example: "Voici une image"
 *     responses:
 *       200:
 *         description: Média envoyé
 */
router.post("/media", sendMediaMessage);

/**
 * @swagger
 * /whatsapp/upload-and-send:
 *   post:
 *     summary: Upload d'une image depuis Postman et envoie WhatsApp
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *               caption:
 *                 type: string
 *                 example: "Voici votre image"
 *     responses:
 *       200:
 *         description: Image uploadée et message envoyé
 */
router.post("/upload-and-send", uploadMiddleware, uploadAndSend);

export default router; // <-- indispensable pour que ce fichier soit un module
