import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec, { swaggerJsonSpec } from "./config/swagger.js";

// Inicializa la aplicación de Express
const app = express();

// Permite crear solicitudes desde el frontend
app.use(cors({
    origin: "http://localhost:5173"
}));

// Permite recibir los datos en formato json
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
    res.json({
        mensaje: "API veterinaria funcionando correctamente - Karen Lozano"
    });
});

// Documentación de la API con Swagger (JSDoc + YAML)
app.use(
    "/api-docs",
    swaggerUi.serveFiles(swaggerSpec),
    swaggerUi.setup(swaggerSpec)
);

// Documentación de la API con Swagger (Archivo JSON)
app.use(
    "/api-docs-json",
    swaggerUi.serveFiles(swaggerJsonSpec),
    swaggerUi.setup(swaggerJsonSpec)
);

// Rutas de autenticación
app.use("/api/auth", authRoutes);

app.use((req, res) => {
    res.status(404).json({
        mensaje: "Ruta no encontrada"
    });
});

app.use(errorMiddleware);

export default app;
