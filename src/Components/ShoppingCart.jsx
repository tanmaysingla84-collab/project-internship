import React from 'react';

const ShoppingCart = ({ cartItems, updateQuantity, removeFromCart }) => {
  if (cartItems.length === 0) {
    return (
      <div
        style={{
          width: '100%',
          padding: '20px',
          border: '1px solid #ddd',
          borderRadius: '10px',
          backgroundColor: '#f9f9f9',
        }}
      >
        <h3>🛒 Shopping Cart</h3>
        <p>Your cart is empty</p>
      </div>
    );
  }

  return (
    <div
      style={{
        width: '100%',
        padding: '20px',
        border: '1px solid #ddd',
        borderRadius: '10px',
        backgroundColor: '#f9f9f9',
        maxHeight: '700px',
        overflowY: 'auto',
      }}
    >
      <h3>🛒 Shopping Cart ({cartItems.length})</h3>

      {cartItems.map((item) => (
        <div
          key={item.id}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px',
            borderBottom: '1px solid #ddd',
            marginBottom: '10px',
            backgroundColor: '#fff',
            borderRadius: '5px',
          }}
        >
          <div style={{ flex: 1 }}>
            <p style={{ margin: '0 0 5px 0', fontWeight: 'bold', fontSize: '14px' }}>
              {item.title}
            </p>
            <p style={{ margin: '0', fontSize: '13px', color: '#666' }}>
              Price: {item.price || 'N/A'}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              style={{
                padding: '5px 8px',
                backgroundColor: '#ff6b6b',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold',
              }}
            >
              −
            </button>

            <input
              type="number"
              value={item.quantity}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                if (!isNaN(val) && val > 0) {
                  updateQuantity(item.id, val);
                }
              }}
              style={{
                width: '40px',
                padding: '5px',
                border: '1px solid #ccc',
                borderRadius: '4px',
                textAlign: 'center',
                fontSize: '14px',
              }}
            />

            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              style={{
                padding: '5px 8px',
                backgroundColor: '#51cf66',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold',
              }}
            >
              +
            </button>

            <button
              onClick={() => removeFromCart(item.id)}
              style={{
                padding: '5px 8px',
                backgroundColor: '#e03131',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '12px',
              }}
            >
              ✕
            </button>
          </div>
        </div>
      ))}

      <div
        style={{          marginTop: '15px',
          paddingTop: '15px',
          borderTop: '2px solid #ddd',
        }}
      >
        <p style={{ fontSize: '16px', fontWeight: 'bold', margin: '0 0 10px 0' }}>
          Total Items: {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        </p>
        <button
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: '#4c6ef5',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default ShoppingCart;
