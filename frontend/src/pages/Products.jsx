import { useEffect, useState } from 'react';
import API from '../api/api';
import './products.css';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [reviews, setReviews] = useState({});
  const [reviewsInput, setReviewsInput] = useState({});
  const [openReview, setOpenReview] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await API.get('/products');
    setProducts(res.data);
  };

  const fetchReviews = async (id) => {
    const res = await API.get(`/reviews/${id}`);
    setReviews(prev => ({ ...prev, [id]: res.data }));
  };

  const handleInputChange = (id, field, value) => {
    setReviewsInput(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value
      }
    }));
  };

  const addReview = async (id) => {
    const data = reviewsInput[id];

    if (!data?.review || !data?.rating) {
      alert("Enter review and rating");
      return;
    }

    await API.post('/reviews', {
      product_id: id,
      review: data.review,
      rating: parseInt(data.rating)
    });

    fetchReviews(id);
    setReviewsInput(prev => ({ ...prev, [id]: {} }));
  };

  return (
    <div className="products-container">
      <h1>Products</h1>

      <div className="product-grid">
        {products.map(p => (
          <div key={p.id} className="product-card">

            <img
              src={`https://picsum.photos/200?random=${p.id}`}
              alt="product"
              className="product-image"
            />

            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p className="price">💲 {p.price}</p>

            <button
              className="toggle-btn"
              onClick={() => {
                setOpenReview(openReview === p.id ? null : p.id);
                fetchReviews(p.id);
              }}
            >
              {openReview === p.id ? "Hide Reviews" : "Show Reviews"}
            </button>

            {openReview === p.id && (
              <div className="review-section">

                {/* Existing reviews */}
                {reviews[p.id]?.map(r => (
                  <div key={r.id} className="review">
                    <span>{"⭐".repeat(r.rating)}</span>
                    <p>{r.review}</p>
                  </div>
                ))}

                {/* Add review */}
                <textarea
                  placeholder="Write your review..."
                  value={reviewsInput[p.id]?.review || ""}
                  onChange={e => handleInputChange(p.id, "review", e.target.value)}
                />

                {/* Star rating */}
                <div className="stars">
                  {[1,2,3,4,5].map(star => (
                    <span
                      key={star}
                      className={
                        star <= (reviewsInput[p.id]?.rating || 0)
                          ? "star active"
                          : "star"
                      }
                      onClick={() => handleInputChange(p.id, "rating", star)}
                    >
                      ⭐
                    </span>
                  ))}
                </div>

                <button className="submit-btn" onClick={() => addReview(p.id)}>
                  Add Review
                </button>

              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}