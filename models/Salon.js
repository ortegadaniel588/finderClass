const bcrypt = require('bcryptjs'); //Encriptar contraseña
const mongoose = require('mongoose');
const { Schema } = mongoose;

const SalonSchema = new Schema({
    numero: { type: String, required: true},
    capacidad: { type: String, required: true},
    latitud: { type: String, required: true},
    longitud: { type: String, required: true},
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

module.exports = mongoose.model('Salon', SalonSchema);