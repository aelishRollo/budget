import React from 'react';
import { FooProvider } from './components/FooContext';
import Counter from './components/Counter';
import BulkOperations from './components/BulkOperations';
import Paid from './components/Paid'


const App: React.FC = () => {
  return (
    <div>
    <FooProvider>
      <div style={{ display: 'flex', justifyContent: 'space-around' ,backgroundColor: 'green'}}>
          <Counter  index={0} name='Something Good' />
          <Counter  index={1} name='Tithe' />    
          <Counter  index={2} name='Spending' />    
          <Counter  index={3} name='Food' />    
          <Counter  index={4} name='Gas' />    
      </div>
      <BulkOperations />
    </FooProvider>
    <Paid name='Rent' / >
    </div>
  );
};

export default App;
