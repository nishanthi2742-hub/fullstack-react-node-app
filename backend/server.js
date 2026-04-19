const express = require('express');
const cors = require('cors');

const productRoutes = require('./routes/productRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const contactRoutes = require('./routes/contactRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/products', productRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/contacts', contactRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Server Error");
});

app.listen(5000, () => console.log("Backend running on port 5000"));