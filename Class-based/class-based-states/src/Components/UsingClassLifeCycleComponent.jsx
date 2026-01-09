import React, { Component } from "react";

class UsingClassLifeCycleComponent extends Component {
  constructor(props) {
    super();
    this.state = {
      count: 0,
      age: 42,
    };
  }
  componentDidMount() {
    console.log("componentDidMount");
    document.title = `count:(${this.state.count})`;
  }
  componentDidUpdate(prevProps, prevState) {
    console.log("componentDidUpdate");
    if (prevProps.count != this.state.count) {
      document.title = `count:(${this.state.count})`;
    }
  }
  render() {
    return (
      <div>
        <button
          onClick={() =>
            this.setState((state) => {
              return { count: state.count + 1 };
            })
          }
        >
          count{this.state.count}
        </button>
      </div>
    );
  }
}
export default UsingClassLifeCycleComponent;
