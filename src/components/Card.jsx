import React from "react";
import "./Card.css";

function Card({ info }) {
  return (
    <article className="cardContainer" aria-label={info.name}>
      <div className="imageContainer">
        <img
          className="cardImage"
          src={info.imageUrl}
          alt={`${info.name}: ${info.description}`}
        />
      </div>
      <div className="textContainer">
        <div className="nameAndCost">
          <h3>{info.name}</h3>
          <h3 className="Cost">{info.cost}$</h3>
        </div>
        <p className="description">{info.description}</p>
        <div className="order">
          <h3>Order a delivery</h3>
        </div>
      </div>
    </article>
  );
}

export default Card;
