import { useEffect, useState } from "react";

function App() {
  const [counter, setCounter] = useState(() => {
    const saved = localStorage.getItem("lastCount");
    return saved ? JSON.parse(saved) : 0;
  });

  useEffect(() => {
    localStorage.setItem("lastCount", JSON.stringify(counter));
  }, [counter]);

  const handleIncrease = () => {
    if (counter >= 0 && counter < 20) {
      setCounter(counter + 1);
    }
  };

  const handleDecrease = () => {
    if (counter > 0) {
      setCounter(counter - 1);
    }
  };

  const removeAll = () => {
    localStorage.removeItem("lastCount");
    setCounter(0);
  };
  return (
    <>
      <div className="container">
        <h1 className="counter">counter app</h1>
        <div className="counter-display">
          <h2>{counter}</h2>
        </div>
        <div className="btns">
          <button className="btn" onClick={handleIncrease}>
            Increase
          </button>
          <button className="btn" onClick={handleDecrease}>
            Decrease
          </button>
        </div>
        <div className="msg">
          {counter === 20 ? <p>Connot Exceed 20</p> : null}
        </div>

        <button className="btnRm" onClick={removeAll}>
          Remove All
        </button>
      </div>
    </>
  );
}

export default App;
