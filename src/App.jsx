import { useState } from 'react';
import './App.css';

function App() {
  const [expression, setExpression] = useState('');

  const handleClick = (value) => {
    setExpression((prev) => prev + value);
  };

  const handleClear = () => {
    setExpression('');
  };

  const handleCalculate = () => {
    try {
      const result = eval(expression).toString();
      setExpression(result);
    } catch (error) {
      alert('Invalid Expression');
    }
  };

  return (
    <div className="calculator">
      <h1>Calculator</h1>
      <input type="text" value={expression} readOnly />

      <div className="buttons">
        <button onClick={() => handleClick('7')}>7</button>
        <button onClick={() => handleClick('8')}>8</button>
        <button onClick={() => handleClick('9')}>9</button>
        <button onClick={() => handleClick('/')}>÷</button>

        <button onClick={() => handleClick('4')}>4</button>
        <button onClick={() => handleClick('5')}>5</button>
        <button onClick={() => handleClick('6')}>6</button>
        <button onClick={() => handleClick('*')}>×</button>

        <button onClick={() => handleClick('1')}>1</button>
        <button onClick={() => handleClick('2')}>2</button>
        <button onClick={() => handleClick('3')}>3</button>
        <button onClick={() => handleClick('-')}>−</button>

        <button onClick={() => handleClick('0')}>0</button>
        <button onClick={() => handleClick('.')}>.</button>
        <button onClick={handleCalculate}>=</button>
        <button onClick={() => handleClick('+')}>+</button>

        <button className="clear" onClick={handleClear}>Clear</button>
      </div>
    </div>
  );
}

export default App;
