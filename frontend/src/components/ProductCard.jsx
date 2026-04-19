export default function ProductCard({ product, onLike }) {
  return (
    <div>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p>Price: {product.price}</p>
      <p>Likes: {product.likes}</p>
      <button onClick={() => onLike(product.id)}>Like</button>
    </div>
  );
}
