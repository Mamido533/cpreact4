import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h3>{count}</h3>
      <button onClick={() => setCount(count + 1)}>+</button>
      <br /><br />
      <button onClick={() => setCount(count - 1)}>-</button>
    </div>
  );
}

export default Counter;
