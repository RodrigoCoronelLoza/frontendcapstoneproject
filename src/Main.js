import React from "react";
import "./Main.css";
import Button from "./components/Button";

function Main() {
  return (
    <>
      <main className="main">
        <div className="presentation">
          <div className="text">
            <h1>Little Lemon</h1>
            <h2>Chicago</h2>
            <p>
              "Venustas nostrum audax cometes cito. Autem corrumpo solutio.
              Deputo vestrum summopere compono."
            </p>
            <Button>Reserve a Table</Button>
          </div>
          <div className="imageHolder">
            <img
              className="imageGreekSalad"
              src="icons_assets/greek salad.jpg"
            />
          </div>
        </div>
      </main>
    </>
  );
}
export default Main;
