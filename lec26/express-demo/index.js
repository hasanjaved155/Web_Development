const express = require('express');
const app = express();

const response = {
    responseCode: 200,
    produts: [
        {
            id: 1,
            name: 'Mackbook'
        },
        {
            id: 2,
            name: 'Iphone'
        }
    ]
}

// app.use((req, res) => {
//     //res.send('<h1>jack</h1>');
//     res.send(response);
// })

app.get('/cat', (req, res) => {
    res.send("meoww");
})

app.get('/bat', (req, res) => {
    res.send("hitshot");
})

app.get('/dog', (req, res) => {
    res.send("bhoonk");
})

app.get('*', (req, res) => {
    res.send("you are requesting the wrong url!");
})


app.post('/hello', (req, res) => {
    res.send('enjoying nodejs');
})



app.listen(8000, () => {
    console.log('express started at port : 8000');
})