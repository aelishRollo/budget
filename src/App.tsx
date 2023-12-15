import React from 'react';
import './App.css';
import Counter from './components/Foo';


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
       <Counter />
      </header>
    </div>
  );
}

export default App;
