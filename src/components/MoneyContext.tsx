import React, { createContext, useContext, useState, ReactNode } from 'react';

// Define the shape of your context data
interface MoneyContextType {
    somethingGood: number;
    setSomethingGood: React.Dispatch<React.SetStateAction<number>>;
    spending: number;
    setSpending: React.Dispatch<React.SetStateAction<number>>;
    tithe: number;
    setTithe: React.Dispatch<React.SetStateAction<number>>;
    foodAndGas: number;
    setFoodAndGas: React.Dispatch<React.SetStateAction<number>>;
    emergencyFund: number;
    setEmergencyFund: React.Dispatch<React.SetStateAction<number>>;
}

// Create the context with a default value
const MoneyContext = createContext<MoneyContextType | undefined>(undefined);

export const useMoneyContext = () => {
    const context = useContext(MoneyContext);
    if (context === undefined) {
        throw new Error('useMoneyContext must be used within a MoneyContextProvider');
    }
    return context;
};

// Create a Provider Component
export const MoneyContextProvider: React.FC<{children: ReactNode}> = ({ children }) => {
    const [somethingGood, setSomethingGood] = useState<number>(0.00);
    const [spending, setSpending] = useState<number>(0.00);
    const [tithe, setTithe] = useState<number>(0.00);
    const [foodAndGas, setFoodAndGas] = useState<number>(0.00)
    const [emergencyFund, setEmergencyFund] = useState<number>(0.00)

    return (
        <MoneyContext.Provider value={{ 
            somethingGood, setSomethingGood, spending, setSpending, tithe, setTithe,
            foodAndGas, setFoodAndGas, emergencyFund, setEmergencyFund }}>
            {children}
        </MoneyContext.Provider>
    );
};
