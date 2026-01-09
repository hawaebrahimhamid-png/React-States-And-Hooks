import React, { useState } from "react";

function ObjStateEx() {
  const [car, setCar] = useState({
    brand: "ford",
    model: "mustang",
    year: "1964",
    color: "red",
    image: "https://i.ytimg.com/vi/hwhVza9y0QU/maxresdefault.jpg",
  });

  const changeColor = () => {
    setCar((prevState) => ({
      ...prevState,
      color: "red",
    }));
  };

  return (
    <div>
      <h2>
        {car.brand} {car.model}
      </h2>
      <p>Year: {car.year}</p>
      <p>Color: {car.color}</p>
      <img src={car.image} alt="car" width="300" />
      <br />
      <button onClick={changeColor}>Change Color</button>
    </div>
  );
}

export default ObjStateEx;
