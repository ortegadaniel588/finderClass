const mongoose = require('mongoose');

mongoose.set('strictQuery', true);
//conexcioón anterior:   mongoose.connect('mongodb+srv://ortegadaniel588:D4n13l0rt3g4.@cluster0.9dsi8jp.mongodb.net/appUsers', {
mongoose.connect('mongodb+srv://ortegadaniel588:D4n13l0rt3g4.@cluster0.8uhslta.mongodb.net/?appName=Cluster0', {
    //useCreateIndex: true,
    //useNewUrlParser: true,
    //useFindAndModify: false
})
    .then(db => console.log('BD conectada'))
    .catch(err => console.error(err));
