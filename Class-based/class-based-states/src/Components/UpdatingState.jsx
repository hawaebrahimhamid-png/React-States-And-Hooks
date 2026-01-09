import React, { Component } from "react";

class UpdatingState extends Component {
  constructor() {
    super();
    this.state = {
      counter: 0,
    };
  }
  increment = () => {
    this.setState((prevState) => ({ counter: prevState.counter + 1 }));
  };
  decrement = () => {
    this.setState((prevState) => ({ counter: prevState.counter - 1 }));
  };
  reset = () => {
    this.setState(() => ({ counter: 1000 }));
  };
  render() {
    return (
      <div>
        <h2>Updating State</h2>
        <h3>{this.state.counter}</h3>
        <button onClick={this.increment}>add 1</button>
        <button onClick={this.decrement}>minus 1</button>
        <button onClick={this.reset}>reset 1</button>
      </div>
    );
  }
}
export default UpdatingState;
