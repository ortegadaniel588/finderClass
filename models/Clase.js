const bcrypt = require('bcryptjs'); //Encriptar contraseña
const mongoose = require('mongoose');
const { Schema } = mongoose;

const ClaseSchema = new Schema({
    nombre: { type: String, required: true},
    docente: { type: String, required: true},
    dia: { type: String, required: true},
    horainicio: { type: String, required: true},
    horafin: { type: String, required: true},
    idsalon: { type: String, required: true},
    date: {type: Date, default: Date.now}
});

/*
UserSchema.methods.encryptPassword = async (latitud) => {
    const salt = await bcrypt.genSalt(10);
    const hash = bcrypt.hash(latitud,salt);
    return hash;
};

UserSchema.methods.matchPassword = async function (latitud) {
    return await bcrypt.compare(longitud, this.latitud);
};*/

module.exports = mongoose.model('Clase', ClaseSchema);