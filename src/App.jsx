import { useState } from "react";
import "./App.css";

function App() {
  const [boxes, setBoxes] = useState([0, 0, 0, 0]);
  const [init, setInit] = useState("");

  const start = () => {
    const n = Number(init);
    setBoxes([n, n * 2, n * 4, n * 8]);
  };

  const choice1 = () => {
    setBoxes(boxes.map((b) => b * 2));
  };

  const choice3 = () => {
    setBoxes([0, boxes[0] + boxes[1], 0, boxes[2] + boxes[3]]);
  };

  return (
    <div className="app">
      <h2>4 Box Game</h2>

      <input
        type="number"
        placeholder="Enter initial value"
        onChange={(e) => setInit(e.target.value)}
      />

      <br />

      <button onClick={start}>Start</button>
      <button onClick={choice1}>Choice 1</button>
      <button onClick={choice3}>Choice 3</button>

      <div className="box-container">
        <div className="box box-a">A : {boxes[0]}</div>
        <div className="box box-b">B : {boxes[1]}</div>
        <div className="box box-c">C : {boxes[2]}</div>
        <div className="box box-d">D : {boxes[3]}</div>
      </div>
    </div>
  );
}

export default App;
