const path = require('path');
const router = require('express').Router();
const Salon = require('../models/Salon');


router.get('/salones', async (req, res)=> {
  //res.send('Estos son los datos');
    const salones = await Salon.find();
    res.render('salon/dato', { salones });
});


module.exports = router;