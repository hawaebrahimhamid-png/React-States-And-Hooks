import React, { Component } from "react";
import AnotherComponent from "./AnotherComponent";
class ClassStateExample extends Component {
  constructor() {
    //super refers to the parent class constructor.(react Component)
    super();
    this.state = {
      state1: 0,
      state2: "Hello There",
    };
  }
  ReactEvent() {
    alert("you clicked me!!");
  }

  render() {
    return (
      <div>
        <h1>This is where you call the state</h1>
        <h2>To call the state:{this.state.state2}</h2>
        <button onClick={this.ReactEvent}>Click me</button>
        <AnotherComponent someproperty={this.state.state2} />
      </div>
    );
  }
}

export default ClassStateExample;
