import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { Express } from "express";
import dotenv from "dotenv";

// Charger les variables d’environnement
dotenv.config();

export const setupSwagger = (app: Express) => {
  const options = {
    definition: {
      openapi: "3.0.0",
      info: {
        title: "API WhatsApp",
        version: "1.0.0",
        description:
          "API pour envoyer des messages et médias via WhatsApp Cloud API",
      },
      servers: [
        {
          url: `${process.env.BASE_URL || "http://localhost:3000"}/api`,
        },
      ],
    },
    // chemins pour toutes les routes où il y a des annotations Swagger
    apis: [
      "./src/routes/*.ts",
      "./src/controllers/*.ts",
      "./src/models/*.ts",
      "./src/docs/**/*.yml",
    ],
  };

  const swaggerSpec = swaggerJSDoc(options);
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};
