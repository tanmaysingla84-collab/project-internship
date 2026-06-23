import React from "react";
function Card(props) {
  return (
    <div>
      this is me
      <div
        style={{
        
          width: "150px",
          height: "150px",
          backgroundColor: "grey",
          border: "2px solid black ",
          borderRadius:"10px",
      margin:"5px"
        }}
      >
        <img
          src={props.productImage}
          alt={props.productName || ''}
          height={50} width={50}
          style={{objectFit:'contain'}}
          onError={(e)=>{e.currentTarget.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="100%" height="100%" fill="%23f3f3f3"/><text x="50%" y="50%" alignment-baseline="middle" text-anchor="middle" font-size="12" fill="%23666">No image</text></svg>'}}
        />
        <p>{props.productName}</p>
        <p>{props.productPrice}</p>

      </div>
    </div>
  );
}
export default Card;
