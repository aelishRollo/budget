import React from 'react';
import { FooProvider } from './components/FooContext';
import Counter from './components/Counter';
import BulkOperations from './components/BulkOperations';

const App: React.FC = () => {
  return (
    <FooProvider>
      <div style={{ display: 'flex', justifyContent: 'space-around' }}>
        {[...Array(5)].map((_, index) => (
          <Counter key={index} index={index} />
        ))}
      </div>
      <BulkOperations />
    </FooProvider>
  );
};

export default App;
