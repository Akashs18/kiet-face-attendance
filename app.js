const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.set('view engine', 'ejs');

app.use(bodyParser.json());
app.use(express.static('public'));

const attendanceRoutes = require('./routes/attendance');
app.use('/attendance', attendanceRoutes);

app.get('/dashboard',(req,res)=>{
  res.render('dashboard');

});

app.get('/', (req, res) => {
  res.render('index');
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
