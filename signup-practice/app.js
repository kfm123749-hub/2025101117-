const express = require('express');
const path = require('node:path');
const userRoute = require('./routes/userRoute');

const app = express();
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use('/signup', userRoute);

const port = Number(process.env.PORT || 3000);
app.listen(port, '127.0.0.1', () => {
  console.log('회원가입 API 실행 중 http://127.0.0.1:' + port + '/signup');
});
