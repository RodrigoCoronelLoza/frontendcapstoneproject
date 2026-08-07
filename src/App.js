// import logo from "./logo.svg";
import React, { useReducer } from "react";
import Header from "./Header";
import Navbar from "./Navbar";
import Main from "./Main";
import Footer from "./Footer";
import About from "./components/About";
import Menu from "./components/Menu";
import BookingPage from "./components/BookingPage";
import OrderOnline from "./components/OrderOnline";
import Login from "./components/Login";
import ConfirmedBooking from "./components/ConfirmedBooking";
import "./App.css";
import "@fontsource/karla"; // Defaults to weight 400
import "@fontsource/karla/700.css"; // Loads weight 700 (Bold)
import "@fontsource/karla/800.css"; // Loads weight 800 (Extra Bold)
import "@fontsource/markazi-text"; // Loads weight 400 (Regular)
import "@fontsource/markazi-text/700.css"; // Loads weight 700 (Bold)
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";

/* global submitAPI */

function AppRoutes() {
  const navigate = useNavigate();

  function submitForm(formData) {
    const success = submitAPI(formData);
    if (success) {
      navigate("/confirmed-booking");
    }
  }

  return (
    <div className="App">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <Navbar />
      <main id="main-content" tabIndex="-1">
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route
            path="/reservations"
            element={<BookingPage submitForm={submitForm} />}
          />
          <Route path="/order" element={<OrderOnline />} />
          <Route path="/login" element={<Login />} />
          <Route path="/confirmed-booking" element={<ConfirmedBooking />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
