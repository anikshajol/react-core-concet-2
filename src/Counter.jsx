import { useState } from "react";

export default function Counter() {
  const [count, setCounter] = useState(0);

  const handleIncrease = () => {
    setCounter(count + 1);
  };

  const handleDecrease = () => {
    if (count <= 0) {
      return;
    }
    setCounter(count - 1);
  };

  const handleReset = () => {
    setCounter(0);
  };

  const counterStyle = {
    border: "1px solid purple",
    padding: "10px",
  };

  return (
    <>
      <div style={counterStyle}>
        <h2>Count: {count} </h2>
        <button onClick={handleIncrease}>+</button>
        <button onClick={handleDecrease}>-</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </>
  );
}
