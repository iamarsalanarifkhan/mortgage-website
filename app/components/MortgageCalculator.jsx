"use client";
import { useState } from "react";
const MortgageCalculator = () => {
    const [price, setPrice] = useState(0);
    
  return (
    <>
      <input
        type="number"
        value={price}
        onChange={(e) => setPrice(Number(e.target.value))}
        placeholder="Property Price"
      />
      <p>Entered Price: {price}</p>
      
    </>
  );
}

export default MortgageCalculator