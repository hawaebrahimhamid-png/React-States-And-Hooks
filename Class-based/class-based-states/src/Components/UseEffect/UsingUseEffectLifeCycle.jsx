import React, { useState, useEffect } from "react";

function UsingUseEffectLifeCycle() {
  const [count, setCount] = useState(0);
  const [age, setAge] = useState(15);
  useEffect(() => {
    document.title = `Count:${count}`;
  }, [count, age]);
  return (
    <div>
      <h3>function based component lifecycle</h3>
      <div className="valueHolder">
        <h4>the value of count is: {count}</h4>
        <button onClick={() => setCount((count) => count + 1)}>
          increment Count
        </button>

        <h4>the value of age is:{age}</h4>
        <button onClick={() => setAge((age) => age + 1)}>increment Age</button>
      </div>
    </div>
  );
}
export default UsingUseEffectLifeCycle;
