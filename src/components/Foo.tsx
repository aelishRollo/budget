import React, { useState, useEffect } from 'react';

const Counter: React.FC = () => {
  // Initialize state with value from local storage or default to 0
  const [foo, setFoo] = useState<number>(() => {
    const savedFoo = localStorage.getItem('foo');
    return savedFoo !== null ? parseInt(savedFoo, 10) : 0;
  });

  // Update local storage when foo changes
  useEffect(() => {
    localStorage.setItem('foo', foo.toString());
  }, [foo]);

  // Function to increment foo
  const incrementFoo = () => {
    setFoo(prevFoo => prevFoo + 1);
  };

  return (
    <div>
      <p>Foo: {foo}</p>
      <button onClick={incrementFoo}>Increment Foo</button>
    </div>
  );
};

export default Counter;
