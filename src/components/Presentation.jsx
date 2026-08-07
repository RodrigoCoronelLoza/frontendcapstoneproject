import React from "react";
import Button from "./Button";
import "./Presentation.css";

function Presentation() {
  return (
    <>
      <section className="presentation" aria-label="Restaurant introduction">
        <div className="text">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>
          <p>
            "Venustas nostrum audax cometes cito. Autem corrumpo solutio. Deputo
            vestrum summopere compono."
          </p>
          <Button>Reserve a Table</Button>
        </div>
        <div className="imageHolder">
          <img
            className="imageGreekSalad"
            src="icons_assets/greek salad.jpg"
            alt="A fresh Greek salad served at Little Lemon restaurant"
            
          />
        </div>
      </section>
    </>
  );
}

export default Presentation;
