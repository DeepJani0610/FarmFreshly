import { useCart } from "../../context/CartContext";
import "./CartDrawer.css";

const CartDrawer = ({ open, onClose }) => {
  const { cart, removeItem, addItem, decItem, clearCart, totalItems, totalPrice } = useCart();

  return (
    <>
      {/* Backdrop */}
      <div
        className={`cart-backdrop ${open ? "open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside className={`cart-drawer ${open ? "open" : ""}`} aria-label="Shopping Cart">
        <div className="cd-header">
          <h2 className="cd-title">
            🛒 My Cart
            {totalItems > 0 && <span className="cd-count">{totalItems}</span>}
          </h2>
          <button className="cd-close" onClick={onClose} aria-label="Close cart">✕</button>
        </div>

        <div className="cd-body">
          {cart.length === 0 ? (
            <div className="cd-empty">
              <span className="cd-empty-icon">🧺</span>
              <p>Your cart is empty</p>
              <small>Add fresh produce and start shopping!</small>
            </div>
          ) : (
            <ul className="cd-list">
              {cart.map((item) => (
                <li className="cd-item" key={item.id}>
                  <img src={item.image} alt={item.name} className="cd-item-img" />
                  <div className="cd-item-info">
                    <p className="cd-item-name">{item.name}</p>
                    <p className="cd-item-price">₹{item.price} {item.unit}</p>
                    <div className="cd-qty-row">
                      <button className="cd-qty-btn" onClick={() => decItem(item.id)}>−</button>
                      <span className="cd-qty">{item.qty}</span>
                      <button className="cd-qty-btn" onClick={() => addItem(item)}>+</button>
                    </div>
                  </div>
                  <div className="cd-item-right">
                    <p className="cd-item-total">₹{item.price * item.qty}</p>
                    <button className="cd-remove" onClick={() => removeItem(item.id)} aria-label="Remove item">🗑</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="cd-footer">
            <div className="cd-summary">
              <span>Total ({totalItems} items)</span>
              <span className="cd-total-price">₹{totalPrice}</span>
            </div>
            <button className="cd-checkout-btn">Proceed to Checkout →</button>
            <button className="cd-clear-btn" onClick={clearCart}>Clear Cart</button>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
