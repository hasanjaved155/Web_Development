const express = require('express');
const session = require('express-session');
const flash = require('express-flash');
const app = express();

app.use(session({
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized: true,
    cookie: { }
  }));

  app.use(flash());

  app.get('/',(req,res) => {
    req.flash('success', 'successfully');
    res.redirect('/index');
  })

  app.get('/index', (req,res) => {
   const msg = req.flash('success');
   res.send(`${msg}`); 
  })

  
  app.listen(1000, () => {
    console.log(`Server Started at port 1000`)
})