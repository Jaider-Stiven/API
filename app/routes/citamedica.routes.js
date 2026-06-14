import {
    eliminarCita,
    insertarCita,
    modificarCita,
    consultarCita
} from "../controllers/cita.controllers.js";
import { Router } from "express";

const route = Router();

route.get("/", consultarCita);
route.post("/", insertarCita);
route.delete("/", eliminarCita);
route.patch("/", modificarCita);

export default route;