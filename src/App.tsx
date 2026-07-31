import React from 'react';
import { useState } from 'react';
import './App.css';

function App() {
  const[count, setCount] = useState(0);

  function incrementCounter()
  {
    setCount(count + 1);
  }

  return (
    <>
      <div className='container'>
        <h1>Count:</h1>
        <p>{count}</p>
        <button onClick={incrementCounter}>Increment</button>
      </div>
    </>
  );
}

export default App;