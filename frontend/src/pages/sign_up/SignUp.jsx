import "./SignUp.css";
import InputObraznic from "./input/input.jsx";
import nameImage from "../../assets/fullNameIcon.png";
import phoneImage from "../../assets/phoneImage.png";
import mailImage from "../../assets/mailImage.png";
import lockImage from "../../assets/lockImage.png";
import { useState } from "react";

export default function SignUpPage() {
  const [rememberName, setRememberName] = useState();
  const [rememberPhone, setRememberPhone] = useState();
  const [rememberEmail, setRememberEmail] = useState();
  const [rememberPassword, setRememberPassword] = useState();

  return (
    <div className="signup-container">
      <div className="title-wrapper">
        <p>Pregatit sa devii influencer IT?</p>
      </div>
      <div className="inputs-wrapper">
        <InputObraznic
          text={"Full name"}
          image={nameImage}
          setThing={setRememberName}
        />
        <InputObraznic
          text={"Phone number"}
          image={phoneImage}
          setThing={setRememberPhone}
        />
        <InputObraznic
          text={"Email"}
          image={mailImage}
          setThing={setRememberEmail}
        />
        <InputObraznic text={"Password"} image={lockImage} type="password" />
        <InputObraznic
          text={"Confirm password"}
          image={lockImage}
          setThing={setRememberPassword}
          type="password"
        />
      </div>
      <div className="button-wrapper">
        <button
          onClick={() => {
            console.log(
              rememberName,
              ">>>>",
              rememberPhone,
              ">>>>",
              rememberEmail,
              ">>>>",
              rememberPassword,
            );
          }}
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}
