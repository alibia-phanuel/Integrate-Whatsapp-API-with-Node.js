import "dotenv/config"; // méthode rapide, équivalente à dotenv.config()
import express from "express";
import cors from "cors";
import morgan from "morgan";
import whatsappRoutes from "./routes/whatsapp.routes";
import { setupSwagger } from "./config/swagger";
import webhookRoutes from "./routes/webhook.routes";
const WEBHOOK_VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN;
const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/whatsapp", whatsappRoutes);
app.use("/api/whatsapp", webhookRoutes);

// Error handling
app.use((err: any, req: any, res: any, next: any) => {
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
    details: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
});

// Swagger
setupSwagger(app);

export default app;
