import {
    eliminarPaciente,
    insertarPaciente,
    modificarPaciente,
    consultarPaciente
} from "../controllers/paciente.controllers.js";
import { Router } from "express";

const route = Router();

route.get("/", consultarPaciente)
route.post("/", insertarPaciente)
route.delete("/", eliminarPaciente);
route.patch("/", modificarPaciente)

export default route;