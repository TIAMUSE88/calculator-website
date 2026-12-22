import "./Calculator.css";

function Calculator() {
  return (
    <div className="Calculator-Content">
      <div className="output">
        <div className="previous-operand">124,000 x</div>
        <div className="current-operand">688657 </div>
      </div>
      <button className="maths-tools">%</button>
      <button className="Back">Back</button>
      <button className="CE">Clear</button>
      <button className="C">←</button>

      <button>7</button>
      <button>8</button>
      <button>9</button>
      <button className="maths-tools">+</button>
      <button>4</button>
      <button>5</button>
      <button>6</button>
      <button className="maths-tools">-</button>
      <button>1</button>
      <button>2</button>
      <button>3</button>
      <button className="maths-tools">x</button>
      <button></button>
      <button>0</button>

      <button className="maths-tools">.</button>
      <button className="maths-tools">÷</button>
    </div>
  );
}

export default Calculator;
