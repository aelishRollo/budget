import React, { useState, useEffect, FormEvent } from 'react';



//select up to all 5 of the moneyTo... and then have a 'pay recurring fee' button to take $ out of that
//pay recurring fee will be things like rent, gym, etc.


type budgetType = {
  moneyToSpend:number,
  moneyToFood:number,
  moneyToEmergencyFund:number,
  moneyToTithe:number,
  moneyToGas:number
  }
  
  const budget:budgetType = {
  
  moneyToSpend:0,
  moneyToFood:0,
  moneyToEmergencyFund:0,
  moneyToTithe:0,
  moneyToGas:0
  
  }
  

  const Budget: React.FC = () => {
    const [foo, setFoo] = useState<number>(() => {
      const savedFoo = localStorage.getItem('foo');
      return savedFoo !== null ? parseFloat(savedFoo) : 0;
    });
    const [inputValue, setInputValue] = useState<string>('');
  
    useEffect(() => {
      localStorage.setItem('foo', foo.toFixed(2));
    }, [foo]);
  
    const handleSubmit = (event: FormEvent) => {
      event.preventDefault();
      const value = parseFloat(inputValue);
      if (!isNaN(value) && /^\d+(\.\d{1,2})?$/.test(inputValue)) {
        setFoo(prevFoo => prevFoo + value);
        setInputValue('');
      } else {
        alert('Please enter a number with up to two decimal places.');
      }
    };
  
    return (
      <div>
        <p>Foo: {foo.toFixed(2)}</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            placeholder="Enter amount"
          />
          <button type="submit">Add to Foo</button>
        </form>
      </div>
    );
  };
  
  export default Budget;
