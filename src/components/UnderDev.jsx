import React from 'react'
import "./UnderDev.css"

function UnderDev({info}) {
  return (
    <div className="underdev">
      <div className="textUnderdev">
        <h1>Little Lemon</h1>
        <h2>{info}</h2>
        <p>
          "UNDER DEVELOPMENT"
        </p>
      </div>
      <div className="imageUnderdev">
        <img
          className="imgUnderdev"
          src="icons_assets/lemon dessert.jpg"
          alt="undDev_Image"
        />
      </div>
    </div>
  );
}

export default UnderDev