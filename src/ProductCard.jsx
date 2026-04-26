function ProductCard({ product, updatePrice, deleteProduct }) {
  return (
    <div className="product-card">
      {product.image_url && (
        <img
          src={product.image_url}
          alt={product.name}
          className="product-image"
        />
      )}

      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p className="price">${product.price}</p>

      <div className="actions">
        <button onClick={() => updatePrice(product.id)}>
          Increase Price
        </button>

        <button onClick={() => deleteProduct(product.id)}>
          Delete
        </button>
      </div>
    </div>
  )
}

export default ProductCard