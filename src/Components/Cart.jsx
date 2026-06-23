import React from "react";

const Cart = (props) => {
  return (
    <div>
      <div
        style={{
          width: "200px",
          height: "300px",

          border: "1px solid white ",
          borderRadius: "5px",
          margin: "5px",
        }}
      >
        <img
          src={props.proImage}
          alt={props.proName || ''}
          height={120} width={200}
          style={{objectFit: 'cover'}}
          onError={(e)=>{e.currentTarget.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="120"><rect width="100%" height="100%" fill="%23f3f3f3"/><text x="50%" y="50%" alignment-baseline="middle" text-anchor="middle" font-size="12" fill="%23666">No image</text></svg>'}}
        />

        <p
          style={{
            color: "blue",
            margin: "5px",
          }}
        >
          {props.proName}
        </p>

        <p
          style={{
            color: "red",
            display: "inline",
          }}
        >
          {props.prodisc}{" "}
        </p>

        <p
          style={{
            display: "inline",
          }}
        >
          <strong>{props.proPrice}</strong>
        </p>

        <p
          style={{
            textDecoration: "line-through",
            color: "gray",
            margin:"0"
          }}
        >
          {props.promrp}
        </p>
      </div>
    </div>
  );
};

export default Cart;
