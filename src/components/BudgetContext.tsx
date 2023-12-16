import React, { createContext, useState, ReactNode, useContext } from 'react';

interface CounterContextType {
  counters: number[];
  addValue: (index: number, value: number) => void;
  subtractValue: (index: number, value: number) => void;
}

const CounterContext = createContext<CounterContextType | undefined>(undefined);

export const useCounterContext = () => {
  const context = useContext(CounterContext);
  if (!context) {
    throw new Error('useCounterContext must be used within a CounterProvider');
  }
  return context;
}

export const CounterProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [counters, setCounters] = useState<number[]>(new Array(5).fill(0));

  const addValue = (index: number, value: number) => {
    const newCounters = [...counters];
    newCounters[index] += value;
    setCounters(newCounters);
  };

  const subtractValue = (index: number, value: number) => {
    const newCounters = [...counters];
    newCounters[index] -= value;
    setCounters(newCounters);
  };

  return (
    <CounterContext.Provider value={{ counters, addValue, subtractValue }}>
      {children}
    </CounterContext.Provider>
  );
};
