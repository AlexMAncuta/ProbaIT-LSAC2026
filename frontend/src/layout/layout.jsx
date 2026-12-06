import Turtle from "../assets/turtle.png";
import Trepied from "../assets/trepied.png";
import Oameni from "../assets/oameni.svg";
import "./layout.css";

export default function Layout() {
  return (
    <div className="poze-container">
      <img src={Turtle} className="testoasa" />
      <img src={Trepied} className="trepied" />
      <img src={Oameni} className="oameni" />
    </div>
  );
}
