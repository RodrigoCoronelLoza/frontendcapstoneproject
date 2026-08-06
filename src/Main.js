import React from "react";
import "./Main.css";
import Presentation from "./components/Presentation";
import Specials from "./components/Specials";

function Main() {
  return (
      <main className="main">
        <Presentation />
        <Specials />
      </main>
  );
}
export default Main;
