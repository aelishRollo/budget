import React from 'react';
import SomethingGood from './components/SomethingGood'
import Tithe from './components/Tithe'
import FoodAndGas from './components/FoodAndGas'


const App: React.FC = () => {
  return (
    <div>
    <SomethingGood />
    <Tithe />
    <FoodAndGas />

    </div>
  );
};

export default App;
