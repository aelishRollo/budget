import React from 'react';
import './App.css';
import Budget from './components/Budget';
import GenericCounter from './components/GenericBudget';
import { CounterProvider } from './components/BudgetContext';
import Counter from './components/Counter';


function App() {
  return (
    <div className="App">
      <header className="App-header">
        <CounterProvider>
          <div className="App" style={{ display: 'flex', justifyContent: 'center' }}>
            {Array.from({ length: 5 }, (_, index) => (
              <Counter key={index} index={index} />
            ))}
          </div>
        </CounterProvider>
      </header>
    </div>
  );
}

export default App;
