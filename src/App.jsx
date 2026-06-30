import React, {useState, useReducer} from 'react'
// import Card from './Components/Card'
import Navbar from './Components/Navbar'
// import Cart from './Components/Cart'
import Mainlanding from './Components/Mainlanding'
import Myfirstusestate from './Components/Myfirstusestate'
// import Visitingcard from './Visitingcard'
import Checksyntheticevent from './Components/Checksyntheticevent'
import Formvalidation from './Components/Formvalidation'
// import { products } from './Components/Mainlanding'
import {Route, Routes} from 'react-router-dom'
import About from './Components/About'
// import home from './Components/Home'
import Contact from './Components/Contact'
import Counterusingusereducer from './Components/counterusingusereducer'
import products from './Components/Products'
import {cartReducer, initialState} from './Components/Cartreducer'
const App = () => {
const [cart, setCart] = useState([]);
const [showCart, setShowCart] = useState(false);
const [search, setSearch] = useState("");
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const [coupon, setCoupon] = useState("")
return(


<div>
  <h1> shopping cart</h1>
  <input type="number" placeholder='discount...' value={coupon} onChange={(e) => setCoupon(e.target.value)}/>
  <h2>total: ${state.total}</h2>

  {
    products.map(product => (
      <div key={product.id} style={{border: "1px solid black", padding: "10px", margin: "10px"}}>
        <h3>{product.title}</h3>
        <p>${product.price}</p>
        <button onClick={() => dispatch({ type: 'ADD_ITEM', payload: product })}>
          Add to Cart
        </button>
        <button onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: product})}>remove</button>
        <button onClick={() => dispatch({ type: 'INCREASE_QTY' , payload: product})}>+</button>
        <button onClick={() => dispatch({ type: "APPLY_COUPON", payload:Number(coupon)})}>apply coupon</button>
      </div>
    ))
  }
    <h2> Cart </h2>
        {state.cart.map((item)=>(
          <div key={item.id}>
            {item.title} - ${item.price}
            <br />
            Qty : {item.quantity}
          <hr />
          </div>
        ))}
            <button onClick={() => dispatch({ type: 'CLEAR_CART', })}>clear</button>

{/* <Mainlanding cart={cart} setCart={setCart} search={search} setSearch={setSearch}  /> */}
</div>


)
}


export default App
 
