const db = require('../config/db');

exports.getProducts = async (req, res) => {
  const [rows] = await db.query('SELECT * FROM products');
  res.json(rows);
};

exports.likeProduct = async (req, res) => {
  const { id } = req.params;
  await db.query('UPDATE products SET likes = likes + 1 WHERE id=?', [id]);
  res.send("Liked");
};