import { Router } from "express";

const tareasRouter = Router();

let tareas = [
    { id: 1, titulo: "Tarea 1", completada: false },
    { id: 2, titulo: "Tarea 2", completada: false },
];

let ultimoId = Math.max(...tareas.map((t) => t.id));
const generarId = () => ++ultimoId;

const esTextoValido = (valor) => typeof valor === "string" && valor.trim().length > 0;

const leerId = (texto) => (/^\d+$/.test(texto) && Number(texto) > 0 ? Number(texto) : null);

const buscarTarea = (req, res, next) => {
    const id = leerId(req.params.id);
    if (id === null) {
        return res.status(400).json({ error: "El id debe ser un entero positivo" });
    }
    const tarea = tareas.find((t) => t.id === id);
    if (!tarea) {
        return res.status(404).json({ error: `No existe una tarea con id ${id}` });
    }
    req.tarea = tarea;
    next();
};

tareasRouter.get("/", (req, res) => {
    res.status(200).json(tareas);
});

tareasRouter.get("/:id", buscarTarea, (req, res) => {
    res.status(200).json(req.tarea);
});

tareasRouter.post("/", (req, res) => {
    const { titulo } = req.body ?? {};

    if (!esTextoValido(titulo)) {
        return res.status(400).json({ error: "El titulo es requerido y debe ser texto" });
    }

    const nueva = { id: generarId(), titulo: titulo.trim(), completada: false };
    tareas.push(nueva);
    res.status(201).json(nueva);
});

tareasRouter.patch("/:id", buscarTarea, (req, res) => {
    const { titulo, completada } = req.body ?? {};

    if (titulo === undefined && completada === undefined) {
        return res.status(400).json({ error: "Envia al menos titulo o completada" });
    }
    if (titulo !== undefined && !esTextoValido(titulo)) {
        return res.status(400).json({ error: "El titulo debe ser texto no vacio" });
    }
    if (completada !== undefined && typeof completada !== "boolean") {
        return res.status(400).json({ error: "completada debe ser true o false" });
    }

    if (titulo !== undefined) req.tarea.titulo = titulo.trim();
    if (completada !== undefined) req.tarea.completada = completada;

    res.status(200).json(req.tarea);
});

tareasRouter.delete("/:id", buscarTarea, (req, res) => {
    tareas = tareas.filter((t) => t.id !== req.tarea.id);
    res.status(200).json({ mensaje: "Tarea eliminada", tarea: req.tarea });
});

export default tareasRouter;
