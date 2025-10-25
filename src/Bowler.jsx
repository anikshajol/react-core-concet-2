import { useState } from "react";

export default function Bowler() {
  const [ball, setBall] = useState(0);
  const [over, setOver] = useState(0);

  const handleSetBall = () => {
    const newBall = ball + 1;
    if (newBall % 6 === 0) {
      setOver(over + 1);
      setBall(0);
    } else {
      setBall(newBall);
    }
  };

  return (
    <div>
      <h2>Over: {over} </h2>
      <h3>Ball:{ball} </h3>
      <button onClick={handleSetBall}>Ball</button>
    </div>
  );
}
