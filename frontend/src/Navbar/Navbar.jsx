import "./Navbar.css";
import Navlogo from "../assets/logo.png";
import { Link } from "react-router-dom";

export default function NavigationBar() {
  return (
    <div className="navBar-container">
      <p>Vlog</p>
      <img src={Navlogo} />

      <div className="leftside">
        <Link to="/search">Search</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Register</Link>
      </div>
    </div>
  );
}
