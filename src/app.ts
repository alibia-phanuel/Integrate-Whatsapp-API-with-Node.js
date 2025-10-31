import express from "express";
import cors from "cors";
import morgan from "morgan";
import whatsappRoutes from "./routes/whatsapp.routes";
import { setupSwagger } from "./config/swagger";

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/whatsapp", whatsappRoutes);

// Swagger
setupSwagger(app);

export default app;
