export const insertarCita = (req, res) => {
    res.send({
        "id": 1,
        "cita": "JOSE MARIA ASNAR",
        "telefono": "3198534561"
    });
};

export const modificarCita = (req, res) => {
    res.send({
        "id": 1,
        "cita": "MODIFICADO MARIA ASNAR",
        "telefono": "3198534561"
    });
};

export const consultarCita = (req, res) => {
    res.send({
        "id": 1,
        "cita": "MUESTRAME A MARIA LA DEL BARRIO",
        "telefono": "3198534561"
    });
};

export const eliminarCita = (req, res) => {
    res.send({
        "id": 1,
        "cita": "REGISTRO ELIMINADO",
        "telefono": "XXXXX"
    });
};
