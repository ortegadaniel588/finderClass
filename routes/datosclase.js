const path = require('path');
const router = require('express').Router();
const Clase = require('../models/Clase');


router.get('/clases', async (req, res)=> {
  //res.send('Estos son los datos');
    const datos = await Clase.find();
    res.render('salon/datosclase', { datos });
});


module.exports = router;