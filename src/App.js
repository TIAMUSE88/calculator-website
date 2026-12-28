import React, { useState } from "react";
import "./App.css";
import Calculator from "./Calculator";

function App() {
  const [page, setPage] = useState("home");
  const [resetKey, setResetKey] = useState(0);

  function goHome() {
    setPage("home");
    setResetKey((previousKey) => previousKey + 1);
  }
  return (
    <div className="App">
      <div
        className={`Calculator-App ${page === "help" ? "Calculator-App-help" : ""}`}
      >
        <header className="WindowFrame-Header">
          <strong>
            <h2 className="App-title">Calculator</h2>
          </strong>
        </header>
        <div className="Window-Menu">
          <button type="button" className="Window-Menu-Item" onClick={goHome}>
            Home
          </button>
          <button type="button" className="Window-Menu-Item">
            Edit
          </button>

          <button type="button" className="Window-Menu-Item">
            View
          </button>

          <button
            type="button"
            className="Window-Menu-Item"
            onClick={() => setPage("help")}
          >
            Help
          </button>
        </div>

        <div className="Window-Content">
          <Calculator page={page} resetKey={resetKey} />
        </div>
      </div>
    </div>
  );
}

export default App;
