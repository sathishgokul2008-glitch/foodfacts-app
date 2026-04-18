function FoodCard({ product }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        marginBottom: "10px",
      }}
    >
      <h3>{product.product_name}</h3>
      <p>{product.brands}</p>

      <img
        src={
          product.image_small_url ||
          "https://via.placeholder.com/100"
        }
        alt={product.product_name}
        width="100"
      />

      <p>Calories: {product?.nutriments?.["energy-kcal_100g"]}</p>
      <p>Protein: {product?.nutriments?.proteins_100g}g</p>
      <p>Fat: {product?.nutriments?.fat_100g}g</p>
    </div>
  );
}

export default FoodCard;