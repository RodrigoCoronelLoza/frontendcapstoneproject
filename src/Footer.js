import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <img src="/icons_assets/Logo.svg" alt="Little Lemmon log" />
      <address>
        <ul>
          <li>Contact</li>
          <li>Address</li>
          <li>Phone number</li>
          <li>Email</li>
        </ul>
      </address>
    </footer>
  );
}
export default Footer;
