import logo from "./logo.svg";
import "./App.css";
import React, { createContext } from "react";
// ClassStateBasedExample
import ClassStateExample from "./Components/ClassStateExample";
import UpdatingState from "./Components/UpdatingState";
import UsingClassLifeCycleComponent from "./Components/UsingClassLifeCycleComponent";
import CounterUsingHooksUseState from "./Components/UseState/CounterUsingHooksUseState";
import ObjStateEx from "./Components/UseState/ObjStateEx";
import UsingUseEffectLifeCycle from "./Components/UseEffect/UsingUseEffectLifeCycle";
import Component1 from "./Components/UseContext/Component1";
export const MyContext = createContext();
function App() {
  return (
    <div className="App">
      <ClassStateExample />
      <UpdatingState />
      <UsingClassLifeCycleComponent />
      <CounterUsingHooksUseState />
      <ObjStateEx />
      <UsingUseEffectLifeCycle />
      <div>
        <MyContext.Provider value="hello world this is apr">
          <Component1 />
        </MyContext.Provider>
      </div>
    </div>
  );
}

export default App;
