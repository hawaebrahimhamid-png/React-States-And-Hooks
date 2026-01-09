import React, { useState } from "react";

function CounterUsingHooksUseState() {
  //use array destruturing and usestate
  const [count, setCount] = useState(0);
  return (
    <div>
      <h2>useStateExample</h2>
      <button onClick={() => setCount((count) => count + 10)}>
        Count:{count}
      </button>
    </div>
  );
}
export default CounterUsingHooksUseState;
