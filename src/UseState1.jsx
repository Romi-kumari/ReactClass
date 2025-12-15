// useState used in objects
import React, { useState } from 'react'

const UseState1 = () => {
  const [Led, setLed] = useState({
    brand: "Samsung",
    sold: 100,
    origin: "India"
  });

  return (
    <div>
      <h2>
        My LED is of {Led.brand} brand, {Led.sold} products have been sold and it
        originated in {Led.origin}
      </h2>

      <button
        onClick={() =>
          setLed(prevState => ({...prevState,origin: "America"}
          ))
        }
      >
        Change Origin
      </button>
    </div>
  );
};

export default UseState1;
