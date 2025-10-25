import { useState } from "react";

export default function Cricket() {
  const [score, setScore] = useState(0);
  const [sixes, setSixes] = useState(0);

  const handleSetSingle = () => {
    const updatedScore = score + 1;
    setScore(updatedScore);
  };

  const handleFours = () => {
    const updatedScore = score + 4;
    setScore(updatedScore);
  };

  const handleSixes = () => {
    const updatedScore = score + 6;
    setScore(updatedScore);
    setSixes(sixes + 1);
  };

  return (
    <>
      <div>
        <h3>
          {score >= 100
            ? "🎉 Congrats! You scored a Century!"
            : score >= 50
            ? "👏 Congrats! You completed your Half Century!"
            : ""}
        </h3>
        <h2>Score: {score} </h2>
        <h4>Sixes : {sixes}</h4>

        <button onClick={handleSetSingle}>Single</button>
        <button onClick={handleFours}>Four</button>
        <button onClick={handleSixes}>Six</button>
      </div>
    </>
  );
}
