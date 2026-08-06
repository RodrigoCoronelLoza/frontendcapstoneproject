import React from "react";
import "./Card.css";

function Card({ info }) {
  return (
    <div className="cardContainer">
      <div className="imageContainer">
        <img className="cardImage" src={info.imageUrl} alt="cardImg" />
      </div>
      <div className="textContainer">
        <div className="nameAndCost">
          <h3>{info.name}</h3>
          <h3 className="Cost">{info.cost}$</h3>
        </div>
        <div className="description">{info.description}</div>
        <div className="order">
          <h3>Order a delivery</h3>
        </div>
      </div>
    </div>
  );
}

export default Card;
