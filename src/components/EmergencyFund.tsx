import React, { useState } from 'react';
import { useMoneyContext } from './MoneyContext';

const MonetaryComponent: React.FC = () => {
    const {emergencyFund, setEmergencyFund} = useMoneyContext();
    const [inputValue, setInputValue] = useState<string>('');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    };

    const addValue = () => {
        const valueToAdd = parseFloat(inputValue);
        if (!isNaN(valueToAdd)) {
            setEmergencyFund(prev => parseFloat((prev + valueToAdd).toFixed(2)));
        }
    };

    const subtractValue = () => {
        const valueToSubtract = parseFloat(inputValue);
        if (!isNaN(valueToSubtract)) {
            setEmergencyFund(prev => parseFloat((prev - valueToSubtract).toFixed(2)));
        }
    };

    return (
        <div>
            <h2>Emergency Fund: ${emergencyFund.toFixed(2)}</h2>
            <input 
                type="number" 
                value={inputValue} 
                onChange={handleInputChange} 
                step="0.01"
            />
            <button onClick={addValue}>Add</button>
            <button onClick={subtractValue}>Subtract</button>
        </div>
    );
};

export default MonetaryComponent;
