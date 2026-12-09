function MenuItem({ name, price, onAdd }) {
  return (
    <div className="menu-item">
      <div>
        <h3>{name}</h3>
        <p>₱{price}</p>
      </div>

      <button type="button" onClick={onAdd}>
        Add to Cart
      </button>
    </div>
  )
}

export default MenuItem

