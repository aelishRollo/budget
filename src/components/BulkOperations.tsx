import React, { useState } from 'react';
import { useFoo } from './FooContext';


const BulkOperations: React.FC = () => {
  const [additionAmount, setAdditionAmount] = useState<string>('');
  const [subtractionAmount, setSubtractionAmount] = useState<string>('');
  const [selections, setSelections] = useState<boolean[]>(new Array(5).fill(false));
  const { distributeAddition, distributeSubtraction } = useFoo();
  const names = ['Something Good','Tithe','Spending','Food','Gas']

  const handleDistributeAddition = () => {
    const parsedAmount = parseFloat(additionAmount);
    if (!isNaN(parsedAmount)) {
      distributeAddition(parsedAmount);
    }
  };

  const handleDistributeSubtraction = () => {
    const parsedAmount = parseFloat(subtractionAmount);
    if (!isNaN(parsedAmount)) {
      distributeSubtraction(parsedAmount, selections);
    }
  };

  const handleCheckboxChange = (index: number) => {
    setSelections(selections.map((selected, i) => (i === index ? !selected : selected)));
  };

  return (
    <div>
      {/* Distribute Addition Form */}
      <div>
        <h3>Distribute Addition</h3>
        <input
          type="number"
          step="0.01"
          value={additionAmount}
          onChange={(e) => setAdditionAmount(e.target.value)}
        />
        <button onClick={handleDistributeAddition}>Distribute</button>
      </div>

      {/* Selective Subtraction Form */}
      <div>
        <h3>Selective Subtraction</h3>
        {names.map((name, index) => (
          <label key={index}>
            <input
              type="checkbox"
              checked={selections[index]}
              onChange={() => handleCheckboxChange(index)}
            />
            {name}
          </label>
        ))}
        <input
          type="number"
          step="0.01"
          value={subtractionAmount}
          onChange={(e) => setSubtractionAmount(e.target.value)}
        />
        <button onClick={handleDistributeSubtraction}>Subtract from Selected</button>
      </div>
    </div>
  );
};

export default BulkOperations;
