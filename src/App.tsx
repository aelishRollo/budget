import React from 'react';
import SomethingGood from './components/SomethingGood'
import Tithe from './components/Tithe'
import FoodAndGas from './components/FoodAndGas'
import Spending from './components/Spending'
import EmergencyFund from './components/EmergencyFund'
import { MoneyContextProvider } from './components/MoneyContext';


const App: React.FC = () => {
  return (
    <div>
      <MoneyContextProvider>
        <SomethingGood />
        <Tithe />
        <FoodAndGas />
        <Spending />
        <EmergencyFund />
      </MoneyContextProvider>
    </div>
  );
};

export default App;
