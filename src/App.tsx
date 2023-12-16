import React from 'react';
import { FooProvider } from './components/FooContext';
import Counter from './components/Counter';
import BulkOperations from './components/BulkOperations';
import Paid from './components/Paid'


const App: React.FC = () => {
  return (
    <div>
    <FooProvider>
      <div style={{ display: 'flex', justifyContent: 'space-around' }}>
        {[...Array(5)].map((_, index) => (
          <Counter key={index} index={index} />
        ))}
      </div>
      <BulkOperations />
    </FooProvider>
    <Paid name='Rent' / >
    </div>
  );
};

export default App;
