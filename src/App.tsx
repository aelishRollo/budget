import React from 'react';
import './App.css';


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



function App() {
  return (
    <div className="App">
      <header className="App-header">
        <p>
          Edit <code>src/App.tsx</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
