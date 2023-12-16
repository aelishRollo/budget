import React, { useState, useEffect, FormEvent } from 'react';

interface GenericCounterProps {
  name: string; // Unique name for each counter
}

const GenericCounter: React.FC<GenericCounterProps> = ({ name }) => {
  const [value, setValue] = useState<number>(() => {
    const savedValue = localStorage.getItem(name);
    return savedValue !== null ? parseFloat(savedValue) : 0;
  });
  const [inputValue, setInputValue] = useState<string>('');

  useEffect(() => {
    localStorage.setItem(name, value.toFixed(2));
  }, [name, value]);

  const handleAddSubmit = (event: FormEvent) => {
    event.preventDefault();
    const numericValue = parseFloat(inputValue);
    if (!isNaN(numericValue) && /^\d+(\.\d{1,2})?$/.test(inputValue)) {
      setValue(prevValue => prevValue + numericValue);
      setInputValue('');
    } else {
      alert('Please enter a number with up to two decimal places.');
    }
  };    

  return (
    <div style={{ margin: '10px' }}>
      <p>{name}: {value.toFixed(2)}</p>
      <form onSubmit={handleAddSubmit}>
        <input
          type="text"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          placeholder="Enter amount"
        />
        <button type="submit">Add to {name}</button>
      </form>
    </div>
  );
};

export default GenericCounter;
