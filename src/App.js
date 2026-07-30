// import logo from "./logo.svg";
import Header from "./Header";
import Navbar from "./Navbar";
import Main from "./Main";
import Footer from "./Footer";
import About from "./components/About";
import Menu from "./components/Menu";
import Reservations from "./components/Reservations";
import OrderOnline from "./components/OrderOnline";
import Login from "./components/Login";
import "./App.css";
import "@fontsource/karla"; // Defaults to weight 400
import "@fontsource/karla/700.css"; // Loads weight 700 (Bold)
import "@fontsource/karla/800.css"; // Loads weight 800 (Extra Bold)
import "@fontsource/markazi-text"; // Loads weight 400 (Regular)
import "@fontsource/markazi-text/700.css"; // Loads weight 700 (Bold)
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  // return <div className="App">HomePageBOL</div>;
  return (
    <BrowserRouter>
      <div className="App">
        <Header />
        <Navbar />
        <Routes>
          <Route path="/" element={<Main />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/menu" element={<Menu />}></Route>
          <Route path="/reservations" element={<Reservations />}></Route>
          <Route path="/order" element={<OrderOnline />}></Route>
          <Route path="/login" element={<Login />}></Route>
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
