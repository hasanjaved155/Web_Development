const express = require('express');
const app = express();



app.get('/search', (req, res) => {
    const { searchItem ='Nothing' } = req.query;
    console.log(searchItem);
    console.log(req.query);
    res.send(`You are search for ${searchItem}`); 
});


app.get('/r/:subredit', (req, res) => {
    const { subredit } = req.params;
    res.send(`you are requesting ${subredit} subredit animal online`)
})


app.listen(3000,() => {
    console.log('server start at port 3000');
})