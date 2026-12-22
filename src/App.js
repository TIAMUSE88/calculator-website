import React from "react";
import "./App.css";
import Calculator from "./Calculator";

function App() {
  return (
    <div className="App">
      <div className="Calculator-App">
        <header className="WindowFrame-Header">
          <h2 className="App-title">Calculator</h2>
        </header>
        <div className="Window-Menu">
          <button type="button" className="Window-Menu-Item">
            Home
          </button>
          <button type="button" className="Window-Menu-Item">
            Edit
          </button>

          <button type="button" className="Window-Menu-Item">
            View
          </button>

          <button type="button" className="Window-Menu-Item">
            Help
          </button>
        </div>

        <div className="Window-Content">
          <Calculator />
        </div>
      </div>
    </div>
  );
}

export default App;
