const path = require('path');
const router = require('express').Router();
const User = require('../models/User');
const Salon = require('../models/Salon');
const passport = require('passport');
const Clase = require('../models/Clase');

//Agregamos una ruta
router.get('/', (req, res)=> {
  res.render('index');
});

//Ruta del acerca
router.get('/about', (req, res)=> {
  res.render('about');
});

//Ruta del inicio de sesión
router.get('/signin', (req, res)=> {
  res.render('users/signin');
});



router.post('/signin', passport.authenticate('local', {
  //successRedirect: '/usuarios',
  successRedirect: '/salones',
  //successRedirect: 'clases',
  failureRedirect: '/signin',
  failureFlash: true
}));


//Ruta del registro USUARIO
router.get('/dato', (req, res)=> {
  res.render('salon/dato');
});


//Ruta del registro USUARIO
router.get('/signup', (req, res)=> {
  res.render('users/signup');
});




router.post('/signup', async (req, res)=> {
  const { name, email, password, password2, identificacion } = req.body;
  const errors = [];
  if(name.length <= 0){
    errors.push({text: 'Ingrese el nombre'})
  }
  if(password != password2){
    errors.push({text: 'Las contraseñas no coinciden'})
  }
  if(email.length <= 0){
    errors.push({text: 'Ingrese Email'})
  }
  if(password.length <= 3){
    errors.push({text: 'Ingrese más de 3 caracteres'})
  }

  if(errors.length > 0){
    res.render('users/signup', {errors, name, email, password, password2, identificacion});
  } else {
    //res.send('OK');
    const emailUser = await User.findOne({email: email});
    if(emailUser){
        req.flash('error_msg', 'El correo ya está registrado');
        res.redirect('/signup');


    } else {
    const newUser = new User({name, email, identificacion,password});
    newUser.password = await newUser.encryptPassword(password);
    await newUser.save();
    req.flash('success_msg', 'Usuario Registrado');
    res.redirect('/signin');
    }
  }
});


//Ruta del registro SALONES
router.get('/crear', (req, res)=> {
  res.render('salon/crear');
});




router.post('/crear', async (req, res)=> {
  const { numero, capacidad, latitud, longitud } = req.body;
  const errors = [];

  if(numero.length <= 0){
    errors.push({text: 'Ingrese # salon'})
  }
  if(capacidad.length <= 0){
    errors.push({text: 'Ingrese capacidad'})
  }
  if(latitud.length <= 0){
    errors.push({text: 'Ingrese latitud'})
  }
  if(longitud.length <= 0){
    errors.push({text: 'Ingrese longitud'})
  }

  if(errors.length > 0){
    res.render('salon/crear', {errors, numero, capacidad, latitud, longitud});
  } else {
    //res.send('OK');
    const numeroSalon = await Salon.findOne({numero: numero});
    if(numeroSalon){
        req.flash('error_msg', 'El salon ya esta registrado');
        res.redirect('/crear');


    } else {
    const newSalon = new Salon({numero, capacidad, latitud,longitud});
    //newUser.password = await newUser.encryptPassword(password);
    await newSalon.save();
    req.flash('success_msg', 'Salon registrado');
    res.redirect('/crear');
    }
  }
});


//Ruta del registro SALONES
router.get('/crearclase', (req, res)=> {
  res.render('salon/crearclase');
});




router.post('/crearclase', async (req, res)=> {
  const { nombre, docente, dia, horainicio, horafin, idsalon} = req.body;
  const errors = [];
  if(nombre.length <= 0){
    errors.push({text: 'Ingrese nombre de la materia'})
  }
  if(docente.length <= 0){
    errors.push({text: 'Ingrese nombre de el docente'})
  }
  if(dia.length <= 0){
    errors.push({text: 'Ingrese el dia'})
  }
  if(horainicio.length <= 0){
    errors.push({text: 'Ingrese la hora i'})
  }
  if(horafin.length <= 0){
    errors.push({text: 'Ingrese la hora f'})
  }
  if(idsalon.length <= 0){
    errors.push({text: 'Ingrese id del salon'})
  }

  if(errors.length > 0){
    res.render('salon/crearclase', {errors, nombre, docente, dia, horainicio, horafin, idsalon});
  } else {
    //res.send('OK');
    const horainicioClase = await Clase.findOne({horainicio: horainicio});
    if(horainicioClase){
        req.flash('error_msg', 'Ya está registrada esa hora');
        res.redirect('/crearclase');


    } else {
    const newClase = new Clase({nombre, docente, dia, horainicio, horafin, idsalon});
    //newClase.password = await newClase.encryptPassword(password);
    await newClase.save();
    req.flash('success_msg', 'Usuario Registrado');
    res.redirect('/crearclase');
    }
  }
});



module.exports = router;
