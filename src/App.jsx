import "./App.css";
import Bowler from "./Bowler";
import Counter from "./Counter";
import Cricket from "./Cricket";

function App() {
  const handleClick = () => {
    alert("Hello event ");
  };

  const handleClick1 = (num) => {
    const sum = num + 10;
    return alert(sum);
  };

  return (
    <>
      <h1>Hello</h1>

      {/* <Cricket /> */}

      <Bowler />

      <Counter />

      <button id="btn"> Click By ID</button>

      <button onClick={handleClick}> Click from </button>

      <button onClick={() => handleClick1(20)}>Click For sum</button>

      <button
        onClick={function () {
          alert("Hello Click one");
        }}
      >
        Click one
      </button>

      <button
        onClick={() => {
          alert("click two");
        }}
      >
        Click two
      </button>
    </>
  );
}

export default App;
