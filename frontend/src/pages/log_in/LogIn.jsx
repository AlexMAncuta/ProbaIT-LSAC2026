import { useState } from "react";
import { Link } from "react-router-dom";
import InputObraznic from "../../pages/sign_up/input/input.jsx";
import mailImage from "../../assets/mailimage.png";
import lockImage from "../../assets/lockImage.png";
import "./LogIn.css";

export default function LogIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="login-container">
      <div className="loginTitle-wrapper">
        <p>
          Bine ai revenit <br /> influencer IT!
        </p>
      </div>
      <div className="loginInputs-wrapper">
        <InputObraznic text={"Email"} image={mailImage} setThing={setEmail} />
        <InputObraznic
          text={"Password"}
          image={lockImage}
          setThing={setPassword}
        />
      </div>
      <div className="loginButton-wrapper">
        <button
          className="loginButton"
          onClick={() => {
            console.log(email, ">>>>", password);
          }}
        >
          Log In
        </button>
      </div>
      <div className="loginLinks-wrapper">
        <Link to="/forgot-password" className="forgot-link">
          Forgot password?
        </Link>
        <p className="signup-prompt">
          No account? Press here to {""}
          <Link to="/signup" className="signup-link">
            sign up
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
