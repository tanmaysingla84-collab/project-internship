import React, { useState } from "react";
// import ShoppingCart from "./ShoppingCart";
// import Search from "./Search";
const Mainlanding = ({cart, setCart, search, setSearch}) => {
   const products = [
    {
      id: 1,
      title: "iPhone 15",
      category: "Smartphone",
      rating: 4.8,
      stock: 15,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
      description: "Latest iPhone",
      quantity: 0,
    },
    {
      id: 2,
      title: "Samsung Galaxy S23",
      category: "Smartphone",
      rating: 4.5,
      stock: 10,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
      description: "Latest Samsung Phone",
      quantity: 0,
    },
    {
      id: 3,
      title: "OnePlus 11",
      category: "Smartphone",
      rating: 4.6,
      stock: 8,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
      description: "Latest OnePlus Phone",
      quantity: 0,
    },
    {
      id: 4,
      title: "Tshirt",
      category: "Clothing",
      rating: 4.2,
      stock: 30,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
      description: "Comfortable Tshirt",
      quantity: 0,
    },
    {
      id: 5,
      title: "Shoes",
      category: "Shoes",
      rating: 4.1,
      stock: 18,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
      description: "Comfortable Shoes",
      quantity: 0,
    },
    {
      id: 6,
      title: "Umbrella",
      category: "Accessories",
      rating: 4.2,
      stock: 30,
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500",
      description: "Durable Umbrella",
      quantity: 0,
    },
    {
      id: 7,
      title: "laptop",
      category: "Electronics",
      rating: 4.5,
      stock: 10,
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
      description: "laptop",
      quantity: 0,
    },
    {
      id: 8,
      title: "watch",
      category: "Accessories",
      rating: 4.6,
      stock: 8,
      image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=500",
      description: "watch",
      quantity: 0,
    },
    {
      id: 9,
      title: "mouse",
      category: "Electronics",
      rating: 4.2,
      stock: 30,
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&fit=crop&auto=format&ixlib=rb-4.0.3&q=80",
      description: "Wireless Mouse",
      quantity: 0,
    },
    {
      id: 10,
      title: "ring",
      category: "Accessories",
      rating: 4.1,
      stock: 18,
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=500",
      description: "Beautiful Ring",
      quantity: 0,
    },
    
  ];

  // const [productList, setProductList] = useState(products);

  // const increaseQuantity = (id) => {
  //   const updatedProducts = productList.map((product) => {
  //     if (product.id === id && product.quantity < product.stock) {
  //       return {
  //         ...product,
  //         quantity: product.quantity + 1,
  //       };
  //     }
  //     return product;
  //   });

  //   setProductList(updatedProducts);
    
  // };
  // const [search, setSearch] = useState("");
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );
//  const [cart, setCart] = useState([]);

// function addToCart(id) {
//   const product = productList.find((p) => p.id === id);

//   const updatedCart = [...cart, product];

//   setCart(updatedCart);

//   console.log(updatedCart); // shows all cart items
// }
function addToCart(product) {
  setCart([...cart, product]);
}
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        justifyContent: "center",
        padding: "20px",
      }}
    >
       
      {filteredProducts.map((product) => (
        <div
          key={product.id}
          style={{
            width: "300px",
            borderRadius: "12px",
            overflow: "hidden",
            padding: "10px",
            background:
              "linear-gradient(135deg, #f5f7ff 0%, #e8edff 100%)",
            boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
          }}
        >
          <p
            style={{
              background: "linear-gradient(to right, purple, blue)",
              color: "white",
              padding: "5px 10px",
              borderRadius: "5px",
              width: "fit-content",
              marginLeft: "auto",
            }}
          >
            {product.category}
          </p>

          <img
            src={product.image}
            alt={product.title}
            style={{
              width: "100%",
              height: "200px",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />

          <h2>{product.title}</h2>

          <p>{product.description}</p>

          <p>⭐ Rating: {product.rating}</p>

          <p>Stock: {product.stock}</p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "10px",
            }}
          >
            <span>Quantity: {product.quantity}</span>

            <button
              onClick={() => increaseQuantity(product.id)}
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "50%",
                border: "none",
                background: "purple",
                color: "white",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              +
            </button>
          </div>

        <button
        onClick={() => addToCart(product)}
  style={{
    width: "100%",
    padding: "10px",
    background: "linear-gradient(to right, purple, blue)",
    color: "white",
    border: "none",
    borderRadius: "5px",
  }}
>
  Add to Cart
</button>
        </div>
      ))}
      {/* <ShoppingCart /> */}
    </div>
  );
};

export default Mainlanding;
