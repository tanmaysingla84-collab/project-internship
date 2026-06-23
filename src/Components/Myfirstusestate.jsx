import React, {useState} from 'react'

const Myfirstusestate = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p> count:  {count} </p>
      <button onClick={() => setCount(count + 1)}>
        increase
      </button>
      {count > 0 && (
        <button onClick={() => setCount(count - 1)}>
          decrease
        </button>
      )}
    </div>
  )
}

export default Myfirstusestate