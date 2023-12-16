import React, { createContext, useState, useContext, ReactNode } from 'react';

interface FooContextType {
  values: number[];
  addToFoo: (index: number, amount: number) => void;
  subtractFromFoo: (index: number, amount: number) => void;
  distributeAddition: (amount: number) => void;
  distributeSubtraction: (amount: number, selections: boolean[]) => void;
}

const FooContext = createContext<FooContextType | undefined>(undefined);

interface FooProviderProps {
    children: ReactNode;
  }

export const FooProvider: React.FC<FooProviderProps> = ({ children }) => {
  const [values, setValues] = useState<number[]>(new Array(5).fill(0));

  const addToFoo = (index: number, amount: number) => {
    setValues(values.map((value, i) => (i === index ? value + amount : value)));
  };

  const subtractFromFoo = (index: number, amount: number) => {
    setValues(values.map((value, i) => (i === index ? value - amount : value)));
  };

  const distributeAddition = (amount: number) => {
    const additionPerFoo = amount / values.length;
    setValues(values.map(value => value + additionPerFoo));
  };

  const distributeSubtraction = (amount: number, selections: boolean[]) => {
    const selectedCount = selections.filter(Boolean).length;
    const subtractionPerFoo = selectedCount > 0 ? amount / selectedCount : 0;
    setValues(values.map((value, index) => (selections[index] ? value - subtractionPerFoo : value)));
  };

  return (
    <FooContext.Provider value={{ values, addToFoo, subtractFromFoo, distributeAddition, distributeSubtraction }}>
      {children}
    </FooContext.Provider>
  );
};

export const useFoo = () => {
  const context = useContext(FooContext);
  if (!context) {
    throw new Error('useFoo must be used within a FooProvider');
  }
  return context;
};
