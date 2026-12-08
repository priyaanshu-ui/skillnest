require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.get('/', (req, res) => res.send('SkillNest API running'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/courses', require('./routes/courses'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(process.env.PORT || 5000, () => console.log('Server started')))
  .catch((e) => console.error(e));