import React from 'react'

function Checksyntheticevent() {
  const handleclick = () => {
    console.log('Button clicked');
  };
  function type(e){
    console.log(e.target.value)
  }

  return (
    <div><button onClick={handleclick()}>click</button>
       <input type="text" placeholder="enter your text" onChange={type}/>
        {/* <button onClick={() => console.log(document.getElementById("input").value)}>click</button> */}
        </div>
  )
}

export default Checksyntheticevent