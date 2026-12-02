import express from "express";
import cors from "cors";
import tareasRouter from "./Service/TareaService.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API de tareas natalaleando");
});

app.use("/tareas", tareasRouter);

app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada:///" });
});

app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ error: "El JSON enviado no es valido broski:///" });
    }
    res.status(500).json({ error: "Error interno del servidor, no esta natalaaleando" });
});

export default app;
