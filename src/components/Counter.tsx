import React, { useState } from 'react';
import { useFoo } from './FooContext';

interface CounterProps {
  index: number;
  name:string;
}

const Counter: React.FC<CounterProps> = ({ index,name }) => {
  const { values, addToFoo, subtractFromFoo } = useFoo();
  const [amount, setAmount] = useState<string>('');

  const handleAdd = () => {
    const parsedAmount = parseFloat(amount);
    if (!isNaN(parsedAmount)) {
      addToFoo(index, parsedAmount);
    }
  };

  const handleSubtract = () => {
    const parsedAmount = parseFloat(amount);
    if (!isNaN(parsedAmount)) {
      subtractFromFoo(index, parsedAmount);
    }
  };

  return (
    <div>
      <p>{name}: {values[index]}</p>
      <input
        type="number"
        step="0.01"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
      <button onClick={handleSubtract}>Subtract</button>
    </div>
  );
};

export default Counter;
