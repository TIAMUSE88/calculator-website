import { useReducer } from "react";
import DigitButton from "./DigitButton";
import OperationButton from "./OperationButton";
import "./Calculator.css";

export const ACTIONS = {
  ADD_DIGIT: "add-digit",
  CLEAR: "clear",
  BACK: "delete-digit",
  CHOOSE_OPERATION: "choose-operation",
  EVALUATE: "evaluate",
};

function reducer(state, { type, payload }) {
  switch (type) {
    case ACTIONS.ADD_DIGIT:
      if (state.overwrite) {
        return {
          ...state,
          currentOperand: payload.digit,
          overwrite: false,
        };
      }
      if (payload.digit === "0" && state.currentOperand === "0") {
        return state;
      }
      if (payload.digit === "." && state.currentOperand?.includes(".")) {
        return state;
      }
      if (payload.digit === "." && state.currentOperand == null) {
        return {
          ...state,
          currentOperand: "0.",
        };
      }
      return {
        ...state,
        currentOperand: `${state.currentOperand || ""}${payload.digit}`,
      };
    case ACTIONS.CHOOSE_OPERATION:
      if (state.currentOperand == null && state.previousOperand == null) {
        return state;
      }
      if (state.currentOperand == null) {
        return {
          ...state,
          operation: payload.operation,
        };
      }

      if (state.previousOperand == null) {
        return {
          ...state,
          operation: payload.operation,
          previousOperand: state.currentOperand,
          currentOperand: null,
        };
      }
      return {
        ...state,
        previousOperand: evaluate(state),
        operation: payload.operation,
        currentOperand: null,
      };
    case ACTIONS.EVALUATE:
      if (
        state.operation == null ||
        state.currentOperand == null ||
        state.previousOperand == null
      ) {
        return state;
      }
      return {
        ...state,
        overwrite: true,
        previousOperand: null,
        operation: null,
        currentOperand: evaluate(state),
      };
    case ACTIONS.BACK:
      if (state.overwrite) {
        return {
          ...state,
          overwrite: false,
          currentOperand: null,
        };
      }
      if (state.currentOperand == null) {
        return state;
      }
      if (state.currentOperand.length <= 1) {
        return {
          ...state,
          currentOperand: null,
        };
      }
      return {
        ...state,
        currentOperand: state.currentOperand.slice(0, -1),
      };
    case ACTIONS.CLEAR:
      return {};
    default:
      return state;
  }
}

function evaluate({ currentOperand, previousOperand, operation }) {
  const prev = parseFloat(previousOperand);
  const current = parseFloat(currentOperand);
  if (isNaN(prev) || isNaN(current)) return "";
  let computation = "";
  switch (operation) {
    case "+":
      computation = prev + current;
      break;
    case "-":
      computation = prev - current;
      break;
    case "÷":
      computation = prev / current;
      break;
    case "×":
      computation = prev * current;
      break;
    default:
      return "";
  }
  return computation.toString();
}

const INTEGER_FORMATTER = new Intl.NumberFormat("en-us", {
  maximumFractionDigits: 0,
});

function formatOperand(operand) {
  if (operand == null) return;
  const [integer, , decimal] = operand.split(".");
  if (decimal == null) return INTEGER_FORMATTER.format(integer);
  return `${INTEGER_FORMATTER.format(integer)}.${decimal}`;
}

function Calculator({ page, resetKey }) {
  const [{ currentOperand, previousOperand, operation }, dispatch] = useReducer(
    reducer,
    {},
  );

  // HELP SCREEN
  if (page === "help") {
    return (
      <div className="calculator-container help-container">
        <div className="help-section">
          <h2>Calculator Help</h2>

          <p className="text-center">
            Welcome to the Calculator! <br />
            Perform basic mathematical calculations using the interactive
            calculator interface.
          </p>

          <h3>How to use the calculator</h3>

          <ol>
            <li>Click the number buttons to enter a value.</li>
            <li>Select an operation to perform a calculation.</li>
            <li>Enter your second number.</li>
            <li>Press the equals (=) button to display your result.</li>
            <li>Use Clear to reset the calculator and start again.</li>
          </ol>

          <h3>Understanding the calculator</h3>

          <h4 className="section-label">Number buttons</h4>
          <p>
            Use the number buttons (0–9) to enter the values you want to
            calculate.
          </p>

          <h4 className="section-label">Decimal point</h4>
          <p>
            Use the decimal point (.) to enter numbers containing decimal
            places.
          </p>

          <div className="speech">
            <h4 className="section-label">Mathematical operations</h4>
            <p>
              Select an operation to determine how your numbers will be
              calculated.
            </p>

            <ul>
              <li>
                <strong>Addition (+):</strong> Adds two numbers together.
              </li>
              <li>
                <strong>Subtraction (-):</strong> Finds the difference between
                two numbers.
              </li>
              <li>
                <strong>Multiplication (×):</strong> Multiplies two numbers.
              </li>
              <li>
                <strong>Division (÷):</strong> Divides one number by another.
              </li>
            </ul>
          </div>

          <h4 className="section-label">Equals (=)</h4>
          <p>Evaluates the calculation and displays the final result.</p>

          <h4 className="section-label">Back</h4>
          <p>
            Removes the last digit entered. If a calculation has just been
            completed, it clears the displayed result.
          </p>

          <h4 className="section-label">Clear</h4>
          <p>Resets the calculator so you can begin a new calculation.</p>

          <h3>Calculation display</h3>
          <p>
            The previous operand displays the first number and selected
            operation, while the current operand displays the number being
            entered or the calculated result.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="Calculator-Content">
      <div className="output">
        <div className="previous-operand">
          {formatOperand(previousOperand)} {operation}
        </div>
        <div className="current-operand">{formatOperand(currentOperand)} </div>
      </div>
      <button className="Back" onClick={() => dispatch({ type: ACTIONS.BACK })}>
        Back
      </button>
      <button onClick={() => dispatch({ type: ACTIONS.CLEAR })}>Clear</button>
      <button
        className="span-two"
        onClick={() => dispatch({ type: ACTIONS.EVALUATE })}
      >
        =
      </button>

      <DigitButton digit="7" dispatch={dispatch} />
      <DigitButton digit="8" dispatch={dispatch} />
      <DigitButton digit="9" dispatch={dispatch} />
      <OperationButton operation="+" dispatch={dispatch} />

      <DigitButton digit="4" dispatch={dispatch} />
      <DigitButton digit="5" dispatch={dispatch} />
      <DigitButton digit="6" dispatch={dispatch} />
      <OperationButton operation="-" dispatch={dispatch} />

      <DigitButton digit="1" dispatch={dispatch} />
      <DigitButton digit="2" dispatch={dispatch} />
      <DigitButton digit="3" dispatch={dispatch} />

      <OperationButton operation="×" dispatch={dispatch} />
      <button></button>
      <DigitButton digit="." dispatch={dispatch} />

      <DigitButton digit="0" dispatch={dispatch} />
      <OperationButton operation="÷" dispatch={dispatch} />
    </div>
  );
}

export default Calculator;
