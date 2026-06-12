import {
    insertarPaciente,
    eliminarPaciente,
    modificarPaciente,
    consultarPaciente
} from "./paciente.controllers.js";

import {
    insertarCita,
    eliminarCita,
    modificarCita,
    consultarCita
} from "./cita.controllers.js";

export default {
    paciente: {
        insertar: insertarPaciente,
        eliminar: eliminarPaciente,
        modificar: modificarPaciente,
        consultar: consultarPaciente
    },
    cita: {
        insertar: insertarCita,
        eliminar: eliminarCita,
        modificar: modificarCita,
        consultar: consultarCita
    }
}