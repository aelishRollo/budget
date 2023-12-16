import React, { useState } from 'react';
import { useCounterContext } from './BudgetContext';

interface CounterProps {
  index: number;
}

const Counter: React.FC<CounterProps> = ({ index }) => {
  const { counters, addValue, subtractValue } = useCounterContext();
  const [inputValue, setInputValue] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleAdd = () => {
    const value = parseFloat(inputValue);
    if (!isNaN(value) && value.toFixed(2) === inputValue) {
      addValue(index, value);
    }
  };

  const handleSubtract = () => {
    const value = parseFloat(inputValue);
    if (!isNaN(value) && value.toFixed(2) === inputValue) {
      subtractValue(index, value);
    }
  };

  return (
    <div style={{ display: 'inline-block', margin: '10px' }}>
      <p>Foo{index + 1}: {counters[index]}</p>
      <input type="text" value={inputValue} onChange={handleInputChange} />
      <button onClick={handleAdd}>Add</button>
      <button onClick={handleSubtract}>Subtract</button>
    </div>
  );
};

export default Counter;
