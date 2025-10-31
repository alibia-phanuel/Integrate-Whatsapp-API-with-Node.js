import { Router } from "express";
import {
  handleWebhook,
  verifyWebhook,
} from "../controllers/webhook.controller";

const router = Router();

/**
 * @swagger
 * /api/whatsapp/webhook:
 *   get:
 *     summary: Vérifie la connexion du webhook avec WhatsApp Cloud API
 *     description: WhatsApp envoie une requête GET lors de la configuration du webhook pour le valider.
 *     parameters:
 *       - in: query
 *         name: hub.mode
 *         schema:
 *           type: string
 *       - in: query
 *         name: hub.verify_token
 *         schema:
 *           type: string
 *       - in: query
 *         name: hub.challenge
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Webhook vérifié avec succès
 *       403:
 *         description: Token invalide
 *   post:
 *     summary: Reçoit les événements de messages WhatsApp (texte, média, audio, statuts, etc.)
 *     description: WhatsApp envoie ici les événements lorsqu’un utilisateur envoie un message ou qu’un statut change.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             example:
 *               object: "whatsapp_business_account"
 *               entry:
 *                 - id: "123456789"
 *                   changes:
 *                     - field: "messages"
 *                       value:
 *                         messages:
 *                           - from: "23760000000"
 *                             type: "text"
 *                             text:
 *                               body: "Hello"
 *     responses:
 *       200:
 *         description: Événement traité avec succès
 */
router.get("/webhook", verifyWebhook);
router.post("/webhook", handleWebhook);

export default router;
