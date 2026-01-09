import React, { useContext } from "react";
import { MyContext } from "../../App";
function UsingUseContext() {
  const exampleContext = useContext(MyContext);
  return (
    <div>
      <p>Using the useContext hook: {exampleContext}</p>
    </div>
  );
}
export default UsingUseContext;
