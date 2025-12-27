const ProductCard = ({ flower }) => {
  return (
    <div className="card">
      <img src={flower.image} alt={flower.name} />
      <h3>{flower.name}</h3>
      <p>₹{flower.price}</p>
      <button>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
