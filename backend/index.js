const express = require('express');
const cors = require('cors');
const { sequelize, Brand, CarModel, User } = require('./storage/models');

const app = express();
app.use(cors());
app.use(express.json());

sequelize.sync().then(() => console.log('БД подключена'));

app.get('/cars', async (req, res) => {
  try {
    const brands = await Brand.findAll({ include: { model: CarModel, as: 'models' } });
    const cars = {};
    brands.forEach(b => { cars[b.name] = b.models.map(m => m.name); });
    res.json(cars);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));