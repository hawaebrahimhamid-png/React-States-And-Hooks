import React from "react";
import { MyContext } from "../../App";
function Component3() {
  return (
    <div>
      <MyContext.Consumer>
        {(data) => {
          return (
            <div>
              <h1>the last child</h1>
              <p>using context API:{data}</p>
            </div>
          );
        }}
      </MyContext.Consumer>
    </div>
  );
}
export default Component3;
