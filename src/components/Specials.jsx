import React from "react";
import Button from "./Button";
import Card from "./Card";
import "./Specials.css";

function Specials() {
  const Dish1 = {
    imageUrl: "icons_assets/greek salad.jpg",
    name: "Dish 1",
    cost: 6,
    description:
      "Aurum mollitia ascit correptius. Caterva cubo cubitum arto cito corrigo. Absconditus caput arca possimus dolore cupio cerno confero vespillo conforto.",
  };
  const Dish2 = {
    imageUrl: "icons_assets/lemon dessert.jpg",
    name: "Dish 2",
    cost: 2,
    description:
      "Aurum mollitia ascit correptius. Caterva cubo cubitum arto cito corrigo. Absconditus caput arca possimus dolore cupio cerno confero vespillo conforto.",
  };
  const Dish3 = {
    imageUrl: "icons_assets/restauranfood.jpg",
    name: "Dish 3",
    cost: 8,
    description:
      "Aurum mollitia ascit correptius. Caterva cubo cubitum arto cito corrigo. Absconditus caput arca possimus dolore cupio cerno confero vespillo conforto.",
  };

  return (
      <section className="specials" aria-label="This week's specials">
        <div className="headerSpecials">
          <h2> This week's specials!</h2>
          <Button>Online Menu</Button>
        </div>
        <div className="cards">
          <Card info={Dish1} />
          <Card info={Dish2} />
          <Card info={Dish3} />
        </div>
      </section>
  );
}

export default Specials;
