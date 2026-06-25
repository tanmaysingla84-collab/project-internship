import React, { useState, useEffect } from "react";

const Myfirstusestate = () => {
  const [count, setCount] = useState(1);
  const [user, setUser] = useState([]);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${count}`)
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, [count]);

  return (
    <div>
      <p>Count: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      {count > 1 && (
        <button onClick={() => setCount(count - 1)}>
          Decrease
        </button>
      )}

      <h1>User Details</h1>

      
        <div>
          <h3>{user.id}</h3>
          <p>{user.name}</p>
          <p>{user.email}</p>
        </div>
      
    </div>
  );
};

export default Myfirstusestate;