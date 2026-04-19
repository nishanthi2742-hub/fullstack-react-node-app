const db = require('../config/db');

exports.addReview = async (req, res) => {
  try {
    const { product_id, review, rating } = req.body;

    // validation
    if (!product_id || !review || !rating) {
      return res.status(400).json({ message: "All fields required" });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be 1-5" });
    }

    await db.query(
      'INSERT INTO reviews(product_id, review, rating) VALUES(?,?,?)',
      [product_id, review, rating]
    );

    res.json({ message: "Review added successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getReviewsByProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    const [rows] = await db.query(
      'SELECT * FROM reviews WHERE product_id=?',
      [productId]
    );

    res.json(rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
