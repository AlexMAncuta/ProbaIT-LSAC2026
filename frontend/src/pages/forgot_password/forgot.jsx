import { useState } from "react";
import { Link } from "react-router-dom";
import InputObraznic from "../../pages/sign_up/input/input.jsx";
import mailImage from "../../assets/mailimage.png";
import "./forgot.css";

export default function Forgot() {
  const [email, setEmail] = useState("");

  return (
    <div className="forgot-container">
      <div className="forgotTitle-wrapper">
        <p>Forgot password</p>
      </div>
      <div className="forgotEmail-wrapper">
        <InputObraznic text={"Email"} image={mailImage} setThing={setEmail} />
      </div>
      <div className="forgotButon-wrapper">
        <button>Send</button>
      </div>
    </div>
  );
}
