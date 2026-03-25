import { useState } from 'react';

function Counter() {

  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => {
    if (count === 0) return;
    setCount(count - 1);
  };
  const reset = () => setCount(0);

  return (
    <div>
      <h1>Count: {count}</h1>

      <button style={{ backgroundColor: '#043123', color: 'white', border: 'none', padding: '10px', margin: '5px' }} onClick={increment}>Increment</button>
      <button style={{ backgroundColor: '#230431', color: 'white', border: 'none', padding: '10px', margin: '5px' }} onClick={decrement}>Decrement</button>
      <button style={{ backgroundColor: '#233104', color: 'white', border: 'none', padding: '10px', margin: '5px' }} onClick={reset}>Reset</button>
    </div>
  );
}

export default Counter;