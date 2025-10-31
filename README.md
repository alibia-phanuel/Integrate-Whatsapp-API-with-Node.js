# WhatsApp Cloud API – Express TypeScript + Swagger UI

![Avatar](https://gigantic-rose-5x2h1c0s81.edgeone.app/pp.png)
## 1️⃣ Présentation

Cette API permet d'envoyer des **messages WhatsApp** (texte, template, média) via l’API WhatsApp Cloud de Facebook.  
Elle est développée en **Node.js + Express + TypeScript**, avec documentation interactive via **Swagger UI**.

**Fonctionnalités :**
- Envoi de messages texte
- Envoi de messages template
- Envoi de messages média avec `media_id`
- Upload d’images depuis le client et envoi automatique
- Documentation interactive via Swagger UI

---

## 2️⃣ Installation

1. Cloner le projet :
```bash
git clone <URL_DU_DEPOT>
cd <NOM_DU_PROJET>```
Installer les dépendances :
npm install
Créer le fichier .env à la racine :
PORT=4000
NODE_ENV=development
APP_NAME=express-ts-mvc

WHATSAPP_TOKEN=<VOTRE_TOKEN_WHATSAPP>
WHATSAPP_ID=<VOTRE_ID_WHATSAPP>
WHATSAPP_NUMBER=<NUMERO_DESTINATAIRE>

npm run dev
## 3️⃣ Documentation Swagger
http://localhost:4000/api-docs
